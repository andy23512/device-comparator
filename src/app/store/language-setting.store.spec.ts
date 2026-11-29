import { TestBed } from '@angular/core/testing';
import { UiLanguage } from '../model/language-setting.model';
import { provideTestTranslate } from '../testing/translate-testing';
import {
  LANGUAGE_SETTING_STORAGE_KEY,
  LanguageSettingStore,
} from './language-setting.store';

describe('LanguageSettingStore', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideTestTranslate()] });
  });

  afterEach(() => localStorage.clear());

  it('keeps its storage key apart from other projects on the same origin', () => {
    expect(LANGUAGE_SETTING_STORAGE_KEY).toBe(
      'device-comparator-languageSetting',
    );
  });

  it('saves the chosen language under the prefixed key', () => {
    const store = TestBed.inject(LanguageSettingStore);
    store.set('uiLanguage', UiLanguage.JP);
    TestBed.flushEffects();
    expect(
      JSON.parse(localStorage.getItem(LANGUAGE_SETTING_STORAGE_KEY) as string),
    ).toEqual({ uiLanguage: 'jp' });
    expect(localStorage.getItem('languageSetting')).toBeNull();
  });

  it('restores a saved language', () => {
    localStorage.setItem(
      LANGUAGE_SETTING_STORAGE_KEY,
      JSON.stringify({ uiLanguage: 'zh-TW' }),
    );
    expect(TestBed.inject(LanguageSettingStore).uiLanguage()).toBe('zh-TW');
  });

  it('ignores a saved language it does not offer', () => {
    localStorage.setItem(
      LANGUAGE_SETTING_STORAGE_KEY,
      JSON.stringify({ uiLanguage: 'fr' }),
    );
    const language = TestBed.inject(LanguageSettingStore).uiLanguage();
    expect(['en', 'zh-TW', 'jp']).toContain(language);
  });
});
