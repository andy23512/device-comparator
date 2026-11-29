import { CdkDrag, CdkDragDrop, CdkDropList } from '@angular/cdk/drag-drop';

import { Component, inject } from '@angular/core';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatDialogContent } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { DeviceListItem } from 'src/app/model/device-list-item.model';
import {
  SUPPORTED_LANGUAGES,
  UiLanguage,
} from 'src/app/model/language-setting.model';
import { DeviceListStore } from 'src/app/store/device-list.store';
import { LanguageSettingStore } from 'src/app/store/language-setting.store';

@Component({
  selector: 'app-setting-dialog',
  standalone: true,
  imports: [
    MatCheckbox,
    MatDialogContent,
    CdkDropList,
    CdkDrag,
    MatIcon,
    MatButtonToggle,
    MatButtonToggleGroup,
    TranslatePipe,
  ],
  templateUrl: './setting-dialog.component.html',
  styleUrl: './setting-dialog.component.scss',
})
export class SettingDialogComponent {
  public readonly deviceListStore = inject(DeviceListStore);
  public devices = this.deviceListStore.devices;
  public readonly languageSettingStore = inject(LanguageSettingStore);
  public readonly uiLanguage = this.languageSettingStore.uiLanguage;
  public readonly languages = SUPPORTED_LANGUAGES;

  public setLanguage(language: UiLanguage) {
    this.languageSettingStore.set('uiLanguage', language);
  }

  public setHide(key: string, value: boolean) {
    this.deviceListStore.setHide(key, value);
  }

  public onDrop(event: CdkDragDrop<DeviceListItem[]>) {
    this.deviceListStore.move(event.previousIndex, event.currentIndex);
  }
}
