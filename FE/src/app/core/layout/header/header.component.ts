import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideMenu } from '@lucide/angular';
import { TranslocoPipe } from '@jsverse/transloco';

import { DrawerComponent } from '../../../shared/components/drawer/drawer.component';
import { LanguageSwitchComponent } from '../language-switch/language-switch.component';
import { NavLinksComponent } from '../nav-links/nav-links.component';
import { SearchFormComponent } from '../search-form/search-form.component';

@Component({
  selector: 'app-header',
  imports: [
    DrawerComponent,
    LanguageSwitchComponent,
    LucideMenu,
    NavLinksComponent,
    RouterLink,
    SearchFormComponent,
    TranslocoPipe,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {}
