import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import { I18nService } from '../../service/i18n.service';
import {
  CrossReferenceDialogComponent,
  CrossReferenceDialogData,
} from '../cross-reference-dialog/cross-reference-dialog.component';

@Component({
  selector: 'app-default-cell-renderer',
  standalone: true,
  imports: [CommonModule, MatIconModule, TranslatePipe],
  templateUrl: './default-cell-renderer.component.html',
  styleUrl: './default-cell-renderer.component.scss',
})
export class DefaultCellRendererComponent implements ICellRendererAngularComp {
  public value: any;
  public readonly matDialog = inject(MatDialog);
  public readonly i18n = inject(I18nService);

  get valueType() {
    return typeof this.value;
  }

  public agInit(params: ICellRendererParams<any, any, any>): void {
    this.value = params.value;
  }

  public refresh(params: ICellRendererParams<any, any, any>): boolean {
    return false;
  }

  public openCrossReferenceDialog(event: MouseEvent) {
    event.preventDefault();
    this.matDialog.open(CrossReferenceDialogComponent, {
      data: {
        crossReference: this.value.crossReference,
      } satisfies CrossReferenceDialogData,
    });
  }
}
