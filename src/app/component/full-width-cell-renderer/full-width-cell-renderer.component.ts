
import { Component, inject } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';

import { I18nService } from '../../service/i18n.service';

@Component({
  selector: 'app-full-width-cell-renderer',
  standalone: true,
  imports: [],
  templateUrl: './full-width-cell-renderer.component.html',
  styleUrl: './full-width-cell-renderer.component.scss',
})
export class FullWidthCellRendererComponent
  implements ICellRendererAngularComp
{
  public data: any;
  public readonly i18n = inject(I18nService);

  public agInit(params: ICellRendererParams<any, any, any>): void {
    this.data = params.node.data;
  }

  public refresh(params: ICellRendererParams<any, any, any>): boolean {
    return false;
  }
}
