import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

import { PreferencesService } from '../../../../core/preferences/preferences.service';
import { GRADE_LEVELS, GRADES } from '../../config/grades';

/** Drawn for a grade without a fixed scale. */
const DEFAULT_HEIGHT_CM = 8;

/** Choose a Gundam grade and see how big it is beside a drink can. */
@Component({
  selector: 'app-grade-stage',
  imports: [RouterLink, TranslocoPipe],
  templateUrl: './grade-stage.component.html',
  styleUrl: './grade-stage.component.scss',
})
export class GradeStageComponent {
  protected readonly grades = GRADES;
  protected readonly levels = GRADE_LEVELS;
  protected readonly levelSteps = [1, 2, 3];
  protected readonly defaultHeightCm = DEFAULT_HEIGHT_CM;
  protected readonly canHeightCm = 12;
  protected readonly selected = signal(GRADES[0]);
  private readonly language = inject(PreferencesService).language;

  /** 12,5 in Vietnamese, 12.5 in English. */
  protected formatHeight(heightCm: number): string {
    return heightCm.toLocaleString(this.language());
  }
}
