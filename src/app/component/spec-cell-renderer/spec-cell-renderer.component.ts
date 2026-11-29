import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { TranslatePipe } from '@ngx-translate/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';
import {
  CrossReferenceDialogComponent,
  CrossReferenceDialogData,
} from '../cross-reference-dialog/cross-reference-dialog.component';
import { I18nService } from '../../service/i18n.service';

@Component({
  selector: 'app-spec-cell-renderer',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './spec-cell-renderer.component.html',
  styleUrl: './spec-cell-renderer.component.scss',
})
export class SpecCellRendererComponent implements ICellRendererAngularComp {
  public data: any;
  public readonly matDialog = inject(MatDialog);
  public readonly i18n = inject(I18nService);

  public agInit(params: ICellRendererParams<any, any, any>): void {
    this.data = params.data;
  }

  public refresh(params: ICellRendererParams<any, any, any>): boolean {
    return false;
  }

  public openCrossReferenceDialog(event: MouseEvent) {
    event.preventDefault();
    this.matDialog.open(CrossReferenceDialogComponent, {
      data: {
        crossReference: this.data.crossReference,
      } satisfies CrossReferenceDialogData,
    });
  }
}
