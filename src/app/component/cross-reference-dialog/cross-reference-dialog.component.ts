
import { Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
} from '@angular/material/dialog';
import { TranslatePipe } from '@ngx-translate/core';
import { KatexDirective } from '../../directive/katex.directive';
import { I18nService } from '../../service/i18n.service';
import {
  CrossReferenceContent,
  CrossReferenceKey,
} from '../../model/cross-reference.model';

export interface CrossReferenceDialogData {
  crossReference: CrossReferenceKey;
}

@Component({
  selector: 'app-cross-reference-dialog',
  standalone: true,
  imports: [
    KatexDirective,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatButton,
    TranslatePipe,
],
  templateUrl: './cross-reference-dialog.component.html',
  styleUrl: './cross-reference-dialog.component.scss',
})
export class CrossReferenceDialogComponent {
  public readonly data: CrossReferenceDialogData = inject(MAT_DIALOG_DATA);
  private readonly i18n = inject(I18nService);

  get content() {
    return this.i18n.crossReference(this.data.crossReference);
  }

  public isString(item: CrossReferenceContent[0]) {
    return typeof item === 'string';
  }
}
