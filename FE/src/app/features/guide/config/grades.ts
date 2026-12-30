export type GradeLevel = 'easy' | 'medium' | 'hard';

interface Grade {
  code: string;
  /** The same in every language. */
  name: string;
  /** Missing: no fixed scale, so no known height. */
  scale?: string;
  heightCm?: number;
  level: GradeLevel;
  titleKey: string;
  textKey: string;
  /** Query params of /products. */
  filters: Readonly<Record<string, string>>;
}

const GUNDAM_HEIGHT_CM = 1800;

export const GRADE_LEVELS: Readonly<Record<GradeLevel, { step: number; labelKey: string }>> = {
  easy: { step: 1, labelKey: 'guide.level.easy' },
  medium: { step: 2, labelKey: 'guide.level.medium' },
  hard: { step: 3, labelKey: 'guide.level.hard' },
};

export const GRADES: readonly Grade[] = [
  toGrade('HG', 'High Grade', 'easy', 144),
  toGrade('RG', 'Real Grade', 'medium', 144),
  toGrade('MG', 'Master Grade', 'medium', 100),
  toGrade('PG', 'Perfect Grade', 'hard', 60),
  toGrade('SD', 'Super Deformed', 'easy'),
];

function toGrade(code: string, name: string, level: GradeLevel, scaleDivisor?: number): Grade {
  const slug = code.toLowerCase();
  return {
    code,
    name,
    level,
    titleKey: `guide.grades.${slug}.title`,
    textKey: `guide.grades.${slug}.text`,
    filters: { category: 'model_kit', series: 'gundam', grade: slug },
    ...(scaleDivisor && {
      scale: `1/${scaleDivisor}`,
      // Rounded to half a centimeter.
      heightCm: Math.round((GUNDAM_HEIGHT_CM / scaleDivisor) * 2) / 2,
    }),
  };
}
