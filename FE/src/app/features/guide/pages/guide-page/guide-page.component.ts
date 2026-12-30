import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

import { GradeStageComponent } from '../../components/grade-stage/grade-stage.component';
import { TermListComponent } from '../../components/term-list/term-list.component';
import { TypeComparisonComponent } from '../../components/type-comparison/type-comparison.component';
import { OTHER_KINDS, TERMS } from '../../config/terms';

/** Explains the kinds of products to visitors who are new to the hobby. */
@Component({
  selector: 'app-guide-page',
  imports: [
    GradeStageComponent,
    RouterLink,
    TermListComponent,
    TranslocoPipe,
    TypeComparisonComponent,
  ],
  templateUrl: './guide-page.component.html',
  styleUrl: './guide-page.component.scss',
})
export class GuidePageComponent {
  protected readonly otherKinds = OTHER_KINDS;
  protected readonly terms = TERMS;
  /** The id is the fragment of the address: /guide#grades. */
  protected readonly sections = [
    { id: 'types', headingKey: 'guide.types.heading', introKey: 'guide.types.intro' },
    { id: 'grades', headingKey: 'guide.grades.heading', introKey: 'guide.grades.intro' },
    { id: 'more', headingKey: 'guide.more.heading', introKey: 'guide.more.intro' },
    { id: 'terms', headingKey: 'guide.terms.heading', introKey: 'guide.terms.intro' },
  ] as const;
}
