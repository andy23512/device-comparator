import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { TestBed } from '@angular/core/testing';
import { TranslateService } from '@ngx-translate/core';
import { CROSS_REFERENCES } from '../const/cross-reference.consts';
import { CROSS_REFERENCES_JP } from '../const/cross-reference.jp.consts';
import { CROSS_REFERENCES_ZH_TW } from '../const/cross-reference.zh-TW.consts';
import { DEVICES } from '../const/device.consts';
import { SPEC_CATEGORIES } from '../const/spec-category.consts';
import { CrossReferenceContent } from '../model/cross-reference.model';
import { detectUiLanguage } from '../store/language-setting.store';
import {
  loadTranslations,
  provideTestTranslate,
} from '../testing/translate-testing';
import { I18nService } from './i18n.service';

const LANGUAGES = ['en', 'zh-TW', 'jp'] as const;

function readTexts(language: (typeof LANGUAGES)[number]) {
  return JSON.parse(
    readFileSync(
      join(process.cwd(), 'public', 'i18n', `${language}.json`),
      'utf-8',
    ),
  );
}

/** Dotted paths of every leaf, e.g. "info.reviews.cc1.url". */
function leafPaths(object: Record<string, unknown>, prefix = ''): string[] {
  return Object.entries(object).flatMap(([key, value]) =>
    typeof value === 'object' && value !== null
      ? leafPaths(value as Record<string, unknown>, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  );
}

/** Every string value the device data can show, and the units next to numbers. */
function spokenValues() {
  const values = new Set<string>();
  const visit = (spec: unknown) => {
    if (typeof spec === 'string') values.add(spec);
    else if (typeof spec === 'object' && spec !== null) {
      const { type, value, unit } = spec as Record<string, unknown>;
      if (unit) values.add(unit as string);
      if (type === 'string' || type === 'url') values.add(value as string);
    }
  };
  for (const device of DEVICES) {
    for (const category of SPEC_CATEGORIES) {
      for (const { key } of category.specs) {
        visit((device[category.category.key] as Record<string, unknown>)[key]);
      }
    }
  }
  return values;
}

describe('I18nService', () => {
  let service: I18nService;
  let translateService: TranslateService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideTestTranslate()] });
    service = TestBed.inject(I18nService);
    translateService = TestBed.inject(TranslateService);
  });

  it('shows what it is given while nothing is loaded', () => {
    expect(service.value('Embedded')).toBe('Embedded');
    expect(service.spec('memoryType', 'Memory Type')).toBe('Memory Type');
    expect(service.category('other', 'Other Spec')).toBe('Other Spec');
  });

  it('translates values, specs and categories once a language is loaded', () => {
    loadTranslations(translateService, 'zh-TW');
    expect(service.language()).toBe('zh-TW');
    expect(service.value('Embedded')).toBe('嵌入式');
    expect(service.spec('memoryType', 'Memory Type')).toBe('記憶體類型');
    expect(service.category('other', 'Other Spec')).toBe('其他');

    loadTranslations(translateService, 'jp');
    expect(service.language()).toBe('jp');
    expect(service.value('Embedded')).toBe('内蔵');
    expect(service.spec('memoryType', 'Memory Type')).toBe('メモリの種類');
  });

  it('finds values whose text contains dots', () => {
    loadTranslations(translateService, 'jp');
    expect(service.value('0.33 mm (derived) / N/A')).toBe(
      '0.33 mm（算出値）/ N/A',
    );
    expect(service.value('Omron Electronics D2LS-21(20M)')).toBe(
      'Omron Electronics D2LS-21(20M)',
    );
  });

  it('leaves a value without a translation as written', () => {
    loadTranslations(translateService, 'zh-TW');
    expect(service.value('42 gF / 240 gF')).toBe('42 gF / 240 gF');
  });

  it('picks the cross references of the current language', () => {
    expect(service.crossReference('ccx_dependence')).toBe(
      CROSS_REFERENCES.ccx_dependence,
    );
    loadTranslations(translateService, 'zh-TW');
    expect(service.crossReference('ccx_dependence')).toBe(
      CROSS_REFERENCES_ZH_TW.ccx_dependence,
    );
    loadTranslations(translateService, 'jp');
    expect(service.crossReference('ccx_dependence')).toBe(
      CROSS_REFERENCES_JP.ccx_dependence,
    );
  });
});

describe('translation files', () => {
  const texts = Object.fromEntries(LANGUAGES.map((l) => [l, readTexts(l)]));

  it('have the same keys in every language', () => {
    const english = leafPaths(texts['en']).sort();
    for (const language of LANGUAGES) {
      expect(leafPaths(texts[language]).sort()).toEqual(english);
    }
  });

  it('name every spec and category the grid shows', () => {
    for (const language of LANGUAGES) {
      for (const category of SPEC_CATEGORIES) {
        expect(texts[language].categories[category.category.key]).toBeTruthy();
        for (const spec of category.specs) {
          expect(texts[language].specs[spec.key]).toBeTruthy();
        }
      }
    }
  });

  it('translate every value the device data can show', () => {
    for (const language of LANGUAGES) {
      const missing = [...spokenValues()].filter(
        (value) => !(value in texts[language].values),
      );
      // Free-text measurements (e.g. "42 gF / 240 gF") are shown as written.
      expect(
        missing.filter(
          (value) =>
            !/^[\d. ,/()a-zA-Z-]*$/.test(value) || /[a-z]{4}/.test(value),
        ),
      ).toEqual([]);
    }
  });

  it('point the review links at the matching blog edition', () => {
    expect(texts['en'].info.reviews.m4g.url).toContain('/blog/');
    expect(texts['zh-TW'].info.reviews.m4g.url).toContain('/blog-zh-tw/');
    expect(texts['jp'].info.reviews.m4g.url).toContain('/blog-ja/');
  });

  it('keep Simplified Chinese out of zh-TW', () => {
    expect(JSON.stringify(texts['zh-TW'])).not.toMatch(
      /[这个们为说让还从与关变数据录]/,
    );
    expect(JSON.stringify(CROSS_REFERENCES_ZH_TW)).not.toMatch(
      /[这个们为说让还从与关变数据录]/,
    );
  });
});

describe('cross references', () => {
  const urls = (content: CrossReferenceContent) =>
    content.flatMap((part) =>
      typeof part === 'object' && part.type === 'url' ? [part.url] : [],
    );
  const maths = (content: CrossReferenceContent) =>
    content.flatMap((part) =>
      typeof part === 'object' && part.type === 'math' ? [part.content] : [],
    );

  it('cover every key in every language, with the same links and formulas', () => {
    for (const translated of [CROSS_REFERENCES_ZH_TW, CROSS_REFERENCES_JP]) {
      expect(Object.keys(translated).sort()).toEqual(
        Object.keys(CROSS_REFERENCES).sort(),
      );
      for (const [key, english] of Object.entries(CROSS_REFERENCES)) {
        const content = translated[key as keyof typeof translated];
        expect(urls(content)).toEqual(urls(english));
        expect(maths(content)).toEqual(maths(english));
      }
    }
  });
});

describe('detectUiLanguage', () => {
  it('maps browser languages to the UI languages', () => {
    expect(detectUiLanguage('ja')).toBe('jp');
    expect(detectUiLanguage('ja-JP')).toBe('jp');
    expect(detectUiLanguage('zh-TW')).toBe('zh-TW');
    expect(detectUiLanguage('zh-Hant-HK')).toBe('zh-TW');
    expect(detectUiLanguage('en-US')).toBe('en');
    expect(detectUiLanguage(undefined)).toBe('en');
  });

  it('does not offer Simplified Chinese, so it falls back to English', () => {
    expect(detectUiLanguage('zh-CN')).toBe('en');
    expect(detectUiLanguage('zh-Hans')).toBe('en');
  });
});
