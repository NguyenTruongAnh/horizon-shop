import { NamedSlug, Product, ProductImage } from '../models/product.model';
import { DESCRIPTIONS } from './descriptions';
import sources from './product-images.json';

const BANDAI = { slug: 'bandai', name: 'Bandai' };
const KOTOBUKIYA = { slug: 'kotobukiya', name: 'Kotobukiya' };
const GOOD_SMILE = { slug: 'good-smile', name: 'Good Smile Company' };
const ALTER = { slug: 'alter', name: 'Alter' };
const MAX_FACTORY = { slug: 'max-factory', name: 'Max Factory' };
const MEGAHOUSE = { slug: 'megahouse', name: 'MegaHouse' };
const MEDICOM = { slug: 'medicom-toy', name: 'Medicom Toy' };
const KAIYODO = { slug: 'kaiyodo', name: 'Kaiyodo' };

const GUNDAM = { slug: 'gundam', name: 'Gundam' };
const EVANGELION = { slug: 'evangelion', name: 'Evangelion' };
const MEGAMI_DEVICE = { slug: 'megami-device', name: 'Megami Device' };
const FRAME_ARMS_GIRL = { slug: 'frame-arms-girl', name: 'Frame Arms Girl' };
const FRAME_ARMS = { slug: 'frame-arms', name: 'Frame Arms' };
const HEXA_GEAR = { slug: 'hexa-gear', name: 'Hexa Gear' };
const NENDOROID = { slug: 'nendoroid', name: 'Nendoroid' };
const FIGUARTS = { slug: 'sh-figuarts', name: 'S.H.Figuarts' };
const FIGMA = { slug: 'figma', name: 'figma' };
const MAFEX = { slug: 'mafex', name: 'MAFEX' };
const REVOLTECH = { slug: 'revoltech', name: 'Revoltech' };

type MockProduct = Omit<Product, 'id' | 'images' | 'isFeatured'> & { isFeatured?: boolean };

/** Real product names; prices, stock and dates are made up. */
const MOCK_PRODUCTS: readonly MockProduct[] = [
  gundam('hg-gundam-exia', 'HG 1/144 Gundam Exia', 420_000, 'HG', '1/144', '2026-12-20'),
  gundam('hg-zeta-gundam', 'HG 1/144 Zeta Gundam', 480_000, 'HG', '1/144', '2026-09-02'),
  gundam(
    'hg-unicorn-gundam',
    'HG 1/144 Unicorn Gundam (Destroy Mode)',
    550_000,
    'HG',
    '1/144',
    '2026-10-11',
  ),
  {
    ...gundam(
      'hg-zaku-half-cannon',
      'HG 1/144 MS-06CK Zaku Half Cannon',
      520_000,
      'HG',
      '1/144',
      '2026-07-18',
    ),
    status: 'sold_out',
  },
  {
    ...gundam('rg-gundam-exia', 'RG 1/144 Gundam Exia', 750_000, 'RG', '1/144', '2026-11-25'),
    isFeatured: true,
  },
  {
    ...gundam(
      'rg-zaku-ii-char',
      "RG 1/144 MS-06S Zaku II Char's Custom",
      690_000,
      'RG',
      '1/144',
      '2026-08-14',
    ),
    status: 'sold_out',
  },
  {
    ...gundam(
      'mg-freedom-gundam',
      'MG 1/100 Freedom Gundam Ver. 2.0',
      1_250_000,
      'MG',
      '1/100',
      '2026-12-15',
    ),
    isFeatured: true,
  },
  gundam('mg-hi-nu-gundam', 'MG 1/100 Hi-Nu Gundam', 1_650_000, 'MG', '1/100', '2026-06-30'),
  {
    ...gundam('mg-sazabi-ver-ka', 'MG 1/100 Sazabi Ver.Ka', 2_350_000, 'MG', '1/100', '2026-12-27'),
    status: 'pre_order',
    isFeatured: true,
  },
  gundam(
    'full-mechanics-barbatos-lupus',
    'Full Mechanics 1/100 Gundam Barbatos Lupus',
    980_000,
    undefined,
    '1/100',
    '2026-10-29',
  ),
  gundam(
    'full-mechanics-gundam-aerial',
    'Full Mechanics 1/100 Gundam Aerial',
    1_050_000,
    undefined,
    '1/100',
    '2026-12-24',
  ),
  {
    ...gundam('pg-unicorn-gundam', 'PG 1/60 Unicorn Gundam', 5_900_000, 'PG', '1/60', '2026-12-10'),
    status: 'pre_order',
    isFeatured: true,
  },
  gundam('mgsd-gundam-barbatos', 'MGSD Gundam Barbatos', 1_150_000, 'SD', undefined, '2026-11-08'),
  {
    slug: 'rg-evangelion-unit-01',
    name: 'RG All-Purpose Humanoid Decisive Weapon, Artificial Human Evangelion Unit-01',
    price: 1_190_000,
    category: 'model_kit',
    brand: BANDAI,
    series: EVANGELION,
    grade: 'RG',
    status: 'in_stock',
    createdAt: toDate('2026-11-17'),
  },
  kotobukiya(
    'megami-device-asra-ninja',
    'Megami Device Asra Ninja',
    1_290_000,
    MEGAMI_DEVICE,
    '1/1',
    '2026-12-22',
  ),
  {
    ...kotobukiya(
      'frame-arms-girl-gourai',
      'Frame Arms Girl Gourai',
      1_350_000,
      FRAME_ARMS_GIRL,
      undefined,
      '2026-09-21',
    ),
    status: 'sold_out',
  },
  kotobukiya(
    'frame-arms-vulture-custom',
    'Frame Arms RF-Ex10 Vulture Custom',
    1_480_000,
    FRAME_ARMS,
    '1/100',
    '2026-08-29',
  ),
  kotobukiya(
    'hexa-gear-early-governor-vol-6',
    'Hexa Gear Early Governor Vol.6',
    490_000,
    HEXA_GEAR,
    '1/24',
    '2026-07-05',
  ),
  {
    ...kotobukiya(
      'hexa-gear-agnirage',
      'Hexa Gear Agnirage',
      2_190_000,
      HEXA_GEAR,
      '1/24',
      '2026-12-18',
    ),
    status: 'pre_order',
  },
  {
    slug: 'nendoroid-hatsune-miku-shimian-maifu',
    name: 'Nendoroid Hatsune Miku: Shimian Maifu Ver.',
    price: 1_390_000,
    category: 'figure',
    brand: GOOD_SMILE,
    series: NENDOROID,
    status: 'in_stock',
    createdAt: toDate('2026-12-26'),
    isFeatured: true,
  },
  {
    slug: 'hatsune-miku-tell-your-world',
    name: 'Hatsune Miku: Tell Your World Ver.',
    price: 3_450_000,
    category: 'figure',
    brand: GOOD_SMILE,
    scale: '1/8',
    status: 'sold_out',
    createdAt: toDate('2026-05-12'),
  },
  {
    slug: 'mysterious-heroine-x-alter',
    name: 'Mysterious Heroine X',
    price: 4_250_000,
    category: 'figure',
    brand: ALTER,
    scale: '1/7',
    status: 'in_stock',
    createdAt: toDate('2026-11-30'),
    isFeatured: true,
  },
  {
    slug: 'asuna-kotobukiya',
    name: 'Asuna: Fairy Dance Ver.',
    price: 2_150_000,
    category: 'figure',
    brand: KOTOBUKIYA,
    scale: '1/8',
    status: 'in_stock',
    createdAt: toDate('2026-08-03'),
  },
  {
    // Has no photo on purpose: shows the broken image fallback.
    slug: 'portrait-of-pirates-luffy',
    name: 'Portrait.Of.Pirates Monkey D. Luffy',
    price: 3_100_000,
    category: 'figure',
    brand: MEGAHOUSE,
    status: 'pre_order',
    createdAt: toDate('2026-12-12'),
  },
  {
    slug: 'sh-figuarts-super-saiyan-trunks',
    name: 'S.H.Figuarts Super Saiyan Trunks',
    price: 1_450_000,
    category: 'action_figure',
    brand: BANDAI,
    series: FIGUARTS,
    status: 'in_stock',
    createdAt: toDate('2026-12-05'),
    isFeatured: true,
  },
  {
    slug: 'figma-link',
    name: 'figma Link',
    price: 2_290_000,
    category: 'action_figure',
    brand: MAX_FACTORY,
    series: FIGMA,
    status: 'in_stock',
    createdAt: toDate('2026-12-28'),
  },
  {
    slug: 'mafex-amazing-spider-man-2',
    name: 'MAFEX The Amazing Spider-Man 2',
    price: 2_590_000,
    category: 'action_figure',
    brand: MEDICOM,
    series: MAFEX,
    status: 'in_stock',
    createdAt: toDate('2026-10-02'),
  },
  {
    slug: 'mafex-batman',
    name: 'MAFEX Batman',
    price: 2_690_000,
    category: 'action_figure',
    brand: MEDICOM,
    series: MAFEX,
    status: 'pre_order',
    createdAt: toDate('2026-11-11'),
    isFeatured: true,
  },
  {
    slug: 'revoltech-danboard',
    name: 'Revoltech Danboard',
    price: 890_000,
    category: 'action_figure',
    brand: KAIYODO,
    series: REVOLTECH,
    status: 'in_stock',
    createdAt: toDate('2026-06-08'),
  },
  {
    slug: 'gundam-decal-sheet',
    name: 'Gundam Decal',
    price: 95_000,
    category: 'other',
    brand: BANDAI,
    status: 'in_stock',
    createdAt: toDate('2026-04-20'),
  },
];

export const PRODUCTS: readonly Product[] = MOCK_PRODUCTS.map((product, index) => ({
  isFeatured: false,
  ...product,
  id: String(index + 1),
  description: DESCRIPTIONS[product.slug],
  images: findImages(product.slug, product.name),
}));

function gundam(
  slug: string,
  name: string,
  price: number,
  grade: string | undefined,
  scale: string | undefined,
  day: string,
): MockProduct {
  return {
    slug,
    name,
    price,
    grade,
    scale,
    category: 'model_kit',
    brand: BANDAI,
    series: GUNDAM,
    status: 'in_stock',
    createdAt: toDate(day),
  };
}

function kotobukiya(
  slug: string,
  name: string,
  price: number,
  series: NamedSlug,
  scale: string | undefined,
  day: string,
): MockProduct {
  return {
    slug,
    name,
    price,
    series,
    scale,
    category: 'model_kit',
    brand: KOTOBUKIYA,
    status: 'in_stock',
    createdAt: toDate(day),
  };
}

function toDate(day: string): string {
  return `${day}T00:00:00Z`;
}

type ImageSizes = Record<string, { width: number; height: number } | undefined>;

/** Photos are downloaded by tools/download-mock-images.mjs: slug, slug-2, slug-3... */
function findImages(slug: string, alt: string): readonly ProductImage[] {
  const sizes: ImageSizes = sources;
  const images = [toImage(slug, alt, sizes)];
  for (let number = 2; sizes[`${slug}-${number}`]; number++) {
    images.push(toImage(`${slug}-${number}`, `${alt} (${number})`, sizes));
  }
  return images;
}

function toImage(file: string, alt: string, sizes: ImageSizes): ProductImage {
  const { width, height } = sizes[file] ?? { width: 1200, height: 1500 };
  return { url: `/mock/${file}.jpg`, alt, width, height };
}
