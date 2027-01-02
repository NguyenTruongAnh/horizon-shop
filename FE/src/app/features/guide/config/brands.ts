type BrandKindKey =
  'brands.modelKits.heading' | 'brands.figures.heading' | 'brands.actionFigures.heading';

/** Shown when the brand has no product photo. */
export const KIND_DRAWINGS: Readonly<Record<BrandKindKey, string>> = {
  'brands.modelKits.heading': '/images/guide/contents-types.svg',
  'brands.figures.heading': '/images/guide/brand-film-figure.svg',
  'brands.actionFigures.heading': '/images/guide/brand-robot.svg',
};

export interface Brand {
  /** Slug of the brand filter of /products. */
  slug: string;
  name: string;
  /** The kind of product it is best known for in the shop. */
  kindKey: BrandKindKey;
  summaryKey: string;
  /** Names, the same in every language. Leave out the ones named in alsoMakesKey. */
  lines: readonly string[];
  alsoMakesKey: string;
}

/** In the order they are listed: model kits, figures, action figures. */
export const BRANDS: readonly Brand[] = [
  {
    slug: 'bandai',
    name: 'Bandai',
    kindKey: 'brands.modelKits.heading',
    summaryKey: 'brands.bandai.summary',
    lines: ['Gunpla', 'S.H.Figuarts', 'METAL BUILD'],
    alsoMakesKey: 'brands.bandai.alsoMakes',
  },
  {
    slug: 'kotobukiya',
    name: 'Kotobukiya',
    kindKey: 'brands.modelKits.heading',
    summaryKey: 'brands.kotobukiya.summary',
    lines: ['Frame Arms Girl', 'Megami Device', 'Hexa Gear'],
    alsoMakesKey: 'brands.kotobukiya.alsoMakes',
  },
  {
    slug: 'good-smile',
    name: 'Good Smile Company',
    kindKey: 'brands.figures.heading',
    summaryKey: 'brands.goodSmile.summary',
    lines: ['Nendoroid', 'POP UP PARADE'],
    alsoMakesKey: 'brands.goodSmile.alsoMakes',
  },
  {
    slug: 'alter',
    name: 'Alter',
    kindKey: 'brands.figures.heading',
    summaryKey: 'brands.alter.summary',
    lines: ['ALTAiR'],
    alsoMakesKey: 'brands.alter.alsoMakes',
  },
  {
    slug: 'megahouse',
    name: 'MegaHouse',
    kindKey: 'brands.figures.heading',
    summaryKey: 'brands.megahouse.summary',
    lines: ['Portrait.Of.Pirates', 'G.E.M.'],
    alsoMakesKey: 'brands.megahouse.alsoMakes',
  },
  {
    slug: 'max-factory',
    name: 'Max Factory',
    kindKey: 'brands.actionFigures.heading',
    summaryKey: 'brands.maxFactory.summary',
    lines: ['figma'],
    alsoMakesKey: 'brands.maxFactory.alsoMakes',
  },
  {
    slug: 'medicom-toy',
    name: 'Medicom Toy',
    kindKey: 'brands.actionFigures.heading',
    summaryKey: 'brands.medicomToy.summary',
    lines: ['MAFEX', 'BE@RBRICK'],
    alsoMakesKey: 'brands.medicomToy.alsoMakes',
  },
  {
    slug: 'kaiyodo',
    name: 'Kaiyodo',
    kindKey: 'brands.actionFigures.heading',
    summaryKey: 'brands.kaiyodo.summary',
    lines: ['Revoltech', 'Amazing Yamaguchi'],
    alsoMakesKey: 'brands.kaiyodo.alsoMakes',
  },
];

interface OtherBrand {
  name: string;
  textKey: string;
  imageUrl: string;
}

/** Known makers without products in the shop, so they have no links. */
export const OTHER_BRANDS: readonly OtherBrand[] = [
  toOtherBrand('Tamiya', 'tamiya', 'kind-scale-model'),
  toOtherBrand('Hasegawa', 'hasegawa', 'brand-aircraft'),
  toOtherBrand('Aoshima', 'aoshima', 'kind-die-cast'),
  toOtherBrand('Hot Toys', 'hotToys', 'brand-film-figure'),
  toOtherBrand('threezero', 'threezero', 'brand-robot'),
  toOtherBrand('Trumpeter', 'trumpeter', 'brand-warship'),
];

function toOtherBrand(name: string, id: string, imageName: string): OtherBrand {
  return { name, textKey: `brands.more.${id}`, imageUrl: `/images/guide/${imageName}.svg` };
}
