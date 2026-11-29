import { Injectable, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslateService } from '@ngx-translate/core';
import { map, merge } from 'rxjs';
import { CROSS_REFERENCES } from '../const/cross-reference.consts';
import { CROSS_REFERENCES_JA } from '../const/cross-reference.ja.consts';
import { CROSS_REFERENCES_ZH_TW } from '../const/cross-reference.zh-TW.consts';
import {
  CrossReferenceContent,
  CrossReferenceKey,
} from '../model/cross-reference.model';
import { UiLanguage } from '../model/language-setting.model';

const CROSS_REFERENCES_BY_LANGUAGE: Record<
  UiLanguage,
  Record<CrossReferenceKey, CrossReferenceContent>
> = {
  [UiLanguage.EN]: CROSS_REFERENCES,
  [UiLanguage.ZH_TW]: CROSS_REFERENCES_ZH_TW,
  [UiLanguage.JA]: CROSS_REFERENCES_JA,
};

/**
 * Translations for the places a pipe cannot reach: values drawn by ag-Grid cell
 * renderers and the data constants. Every method reads `changes`, so a template or
 * computed that calls one of them is updated when the language or its texts change.
 */
@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly translateService = inject(TranslateService);

  private readonly changes = toSignal(
    merge(
      this.translateService.onLangChange,
      this.translateService.onTranslationChange,
      this.translateService.onFallbackLangChange,
    ).pipe(map(() => ({}))),
    { initialValue: {} },
  );

  /** The language whose texts are loaded now. */
  public language(): UiLanguage {
    this.changes();
    return (
      (this.translateService.getCurrentLang() as UiLanguage) || UiLanguage.EN
    );
  }

  /**
   * Looks `group.name` up; `fallback` is shown while the texts are not loaded yet, or
   * when there is no translation. A name may contain dots (as "0.33 mm" does).
   */
  private lookup(group: string, name: string, fallback: string): string {
    this.changes();
    const key = `${group}.${name}`;
    const translated = this.translateService.instant(key);
    return typeof translated === 'string' && translated !== key
      ? translated
      : fallback;
  }

  /** A spec value such as 'Embedded'. Anything without a translation is shown as written. */
  public value(text: string): string {
    return this.lookup('values', text, text);
  }

  /** A text of the `app` group, such as the title of the spec column. */
  public app(name: string, fallback: string): string {
    return this.lookup('app', name, fallback);
  }

  public spec(key: string, fallback: string): string {
    return this.lookup('specs', key, fallback);
  }

  public category(key: string, fallback: string): string {
    return this.lookup('categories', key, fallback);
  }

  public crossReference(key: CrossReferenceKey): CrossReferenceContent {
    return CROSS_REFERENCES_BY_LANGUAGE[this.language()][key];
  }
}
