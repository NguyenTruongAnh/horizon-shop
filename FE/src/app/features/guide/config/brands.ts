interface Brand {
  /** Slug of the brand filter of /products. */
  slug: string;
  name: string;
  /** The kind of product it is best known for in the shop. */
  kindKey: string;
  summaryKey: string;
  /** Product lines are names, the same in every language. */
  lines: readonly string[];
  alsoMakesKey: string;
  boxColor: 'blue' | 'dark' | 'light' | 'soft' | 'yellow';
  /** Part of the shelf height. */
  boxHeight: string;
}

/** In the order of the shelf: model kits, figures, action figures. */
export const BRANDS: readonly Brand[] = [
  {
    slug: 'bandai',
    name: 'Bandai',
    kindKey: 'brands.modelKits.heading',
    summaryKey: 'brands.bandai.summary',
    lines: ['Gunpla', 'S.H.Figuarts', 'METAL BUILD'],
    alsoMakesKey: 'brands.bandai.alsoMakes',
    boxColor: 'blue',
    boxHeight: '96%',
  },
  {
    slug: 'kotobukiya',
    name: 'Kotobukiya',
    kindKey: 'brands.modelKits.heading',
    summaryKey: 'brands.kotobukiya.summary',
    lines: ['Frame Arms Girl', 'Megami Device', 'Hexa Gear', 'ARTFX J'],
    alsoMakesKey: 'brands.kotobukiya.alsoMakes',
    boxColor: 'dark',
    boxHeight: '84%',
  },
  {
    slug: 'good-smile',
    name: 'Good Smile Company',
    kindKey: 'brands.figures.heading',
    summaryKey: 'brands.goodSmile.summary',
    lines: ['Nendoroid', 'POP UP PARADE', 'MODEROID'],
    alsoMakesKey: 'brands.goodSmile.alsoMakes',
    boxColor: 'yellow',
    boxHeight: '74%',
  },
  {
    slug: 'alter',
    name: 'Alter',
    kindKey: 'brands.figures.heading',
    summaryKey: 'brands.alter.summary',
    lines: ['ALTAiR', 'ALMECHA'],
    alsoMakesKey: 'brands.alter.alsoMakes',
    boxColor: 'light',
    boxHeight: '90%',
  },
  {
    slug: 'megahouse',
    name: 'MegaHouse',
    kindKey: 'brands.figures.heading',
    summaryKey: 'brands.megahouse.summary',
    lines: ['Portrait.Of.Pirates', 'G.E.M.', 'Variable Action Heroes'],
    alsoMakesKey: 'brands.megahouse.alsoMakes',
    boxColor: 'soft',
    boxHeight: '80%',
  },
  {
    slug: 'max-factory',
    name: 'Max Factory',
    kindKey: 'brands.actionFigures.heading',
    summaryKey: 'brands.maxFactory.summary',
    lines: ['figma', 'PLAMAX'],
    alsoMakesKey: 'brands.maxFactory.alsoMakes',
    boxColor: 'blue',
    boxHeight: '72%',
  },
  {
    slug: 'medicom-toy',
    name: 'Medicom Toy',
    kindKey: 'brands.actionFigures.heading',
    summaryKey: 'brands.medicomToy.summary',
    lines: ['MAFEX', 'BE@RBRICK'],
    alsoMakesKey: 'brands.medicomToy.alsoMakes',
    boxColor: 'light',
    boxHeight: '94%',
  },
  {
    slug: 'kaiyodo',
    name: 'Kaiyodo',
    kindKey: 'brands.actionFigures.heading',
    summaryKey: 'brands.kaiyodo.summary',
    lines: ['Revoltech', 'Amazing Yamaguchi'],
    alsoMakesKey: 'brands.kaiyodo.alsoMakes',
    boxColor: 'dark',
    boxHeight: '78%',
  },
];

/** Known makers without products in the shop, so they have no links. */
export const OTHER_BRANDS: readonly { name: string; textKey: string }[] = [
  { name: 'Tamiya', textKey: 'brands.more.tamiya' },
  { name: 'Hasegawa', textKey: 'brands.more.hasegawa' },
  { name: 'Aoshima', textKey: 'brands.more.aoshima' },
  { name: 'Hot Toys', textKey: 'brands.more.hotToys' },
  { name: 'threezero', textKey: 'brands.more.threezero' },
  { name: 'Trumpeter', textKey: 'brands.more.trumpeter' },
];
