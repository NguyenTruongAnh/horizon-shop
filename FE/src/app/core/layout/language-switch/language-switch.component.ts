import { Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

import { LANGUAGES, Language } from '../../preferences/language.model';
import { PreferencesService } from '../../preferences/preferences.service';

@Component({
  selector: 'app-language-switch',
  imports: [TranslocoPipe],
  templateUrl: './language-switch.component.html',
  styleUrl: './language-switch.component.scss',
})
export class LanguageSwitchComponent {
  private readonly preferences = inject(PreferencesService);

  protected readonly languages = LANGUAGES;
  protected readonly currentLanguage = this.preferences.language;

  protected selectLanguage(language: Language): void {
    this.preferences.setLanguage(language);
  }
}
