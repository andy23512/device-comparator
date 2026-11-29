import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { TranslateService, provideTranslateService } from '@ngx-translate/core';

/** Translate providers for tests: no HTTP loader, texts are set by `loadTranslations`. */
export function provideTestTranslate() {
  return provideTranslateService({ lang: 'en', fallbackLang: 'en' });
}

/** Reads the real texts of a language from `public/i18n` and switches to it. */
export function loadTranslations(
  translateService: TranslateService,
  language: 'en' | 'zh-TW' | 'jp',
) {
  const path = join(process.cwd(), 'public', 'i18n', `${language}.json`);
  translateService.setTranslation(
    language,
    JSON.parse(readFileSync(path, 'utf-8')),
  );
  translateService.use(language);
}
