
import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import {
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle,
} from '@angular/material/dialog';
import { TranslatePipe } from '@ngx-translate/core';

interface Reference {
  nameKey: string;
  url: string;
}

interface ReferenceGroup {
  nameKey: string;
  references: Reference[];
}

@Component({
  selector: 'app-information-dialog',
  standalone: true,
  imports: [
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatButton,
    TranslatePipe,
  ],
  templateUrl: './information-dialog.component.html',
  styleUrl: './information-dialog.component.scss',
})
export class InformationDialogComponent {
  reviewKeys = ['cc1', 'cc2', 'keycaps', 'm4g'];
  referenceGroups: ReferenceGroup[] = [
    {
      nameKey: 'groups.charachorder',
      references: [
        {
          nameKey: 'references.masterForgeSpecsVideo',
          url: 'https://youtu.be/x2swE9URxeA?feature=shared',
        },
        {
          nameKey: 'references.cc2ProductPage',
          url: 'https://www.charachorder.com/products/cc2',
        },
        {
          nameKey: 'references.cclProductPage',
          url: 'https://www.charachorder.com/products/charachorder-lite',
        },
        {
          nameKey: 'references.ccxKickstarter',
          url: 'https://www.kickstarter.com/projects/charachorder/charachorder-x-type-at-the-speed-of-thought/',
        },
        {
          nameKey: 'references.charachorderDocs',
          url: 'https://docs.charachorder.com',
        },
        {
          nameKey: 'references.charachorderDiscord',
          url: 'https://discord.gg/charachorder',
        },
      ],
    },
    {
      nameKey: 'groups.svalboard',
      references: [
        {
          nameKey: 'references.svalboardProductPage',
          url: 'https://svalboard.com/products/lightly',
        },
        {
          nameKey: 'references.svalboardManual',
          url: 'https://docs.google.com/document/d/1Um4EAIK-GLQGw-9xHUFe-aCtHJDENYUSzhcqQi9ppwU/edit?tab=t.0',
        },
        {
          nameKey: 'references.qmkCombos',
          url: 'https://docs.qmk.fm/features/combo',
        },
        {
          nameKey: 'references.svalboardDiscord',
          url: 'https://discord.gg/DnGcHM4Rg8',
        },
      ],
    },
  ];
}
