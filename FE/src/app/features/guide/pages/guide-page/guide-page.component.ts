import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

import { BuildManualComponent } from '../../components/build-manual/build-manual.component';
import { CapsuleMachineComponent } from '../../components/capsule-machine/capsule-machine.component';
import { FirstPicksComponent } from '../../components/first-picks/first-picks.component';
import { GradeStageComponent } from '../../components/grade-stage/grade-stage.component';
import { GuideSwitchComponent } from '../../components/guide-switch/guide-switch.component';
import { TypeComparisonComponent } from '../../components/type-comparison/type-comparison.component';

/** Explains the kinds of products to visitors who are new to the hobby. */
@Component({
  selector: 'app-guide-page',
  imports: [
    BuildManualComponent,
    CapsuleMachineComponent,
    FirstPicksComponent,
    GradeStageComponent,
    GuideSwitchComponent,
    NgOptimizedImage,
    RouterLink,
    TranslocoPipe,
    TypeComparisonComponent,
  ],
  templateUrl: './guide-page.component.html',
  styleUrl: './guide-page.component.scss',
})
export class GuidePageComponent {
  /** The id is the fragment of the address: /guide#grades. */
  protected readonly sections = [
    {
      id: 'types',
      headingKey: 'guide.types.heading',
      introKey: 'guide.types.intro',
      imageUrl: '/images/guide/contents-types.svg',
    },
    {
      id: 'grades',
      headingKey: 'guide.grades.heading',
      introKey: 'guide.grades.intro',
      imageUrl: '/images/guide/contents-grades.svg',
    },
    {
      id: 'more',
      headingKey: 'guide.more.heading',
      introKey: 'guide.more.intro',
      imageUrl: '/images/guide/kind-gashapon.svg',
    },
    {
      id: 'terms',
      headingKey: 'guide.terms.heading',
      introKey: 'guide.terms.intro',
      imageUrl: '/images/guide/step-nipper.svg',
    },
  ] as const;
}
