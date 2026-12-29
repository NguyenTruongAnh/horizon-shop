import { CatalogGroup } from '../models/catalog.model';

/** Curated menu of the product page. Edit this list to add, remove or reorder entries. */
export const CATALOG_MENU: readonly CatalogGroup[] = [
  {
    id: 'gundam',
    labelKey: 'product.catalog.gundam',
    filters: { category: 'model_kit', series: 'gundam' },
    items: [
      { name: 'HG', filters: { category: 'model_kit', series: 'gundam', grade: 'hg' } },
      { name: 'RG', filters: { category: 'model_kit', series: 'gundam', grade: 'rg' } },
      { name: 'MG', filters: { category: 'model_kit', series: 'gundam', grade: 'mg' } },
      { name: 'PG', filters: { category: 'model_kit', series: 'gundam', grade: 'pg' } },
      { name: 'SD', filters: { category: 'model_kit', series: 'gundam', grade: 'sd' } },
    ],
  },
  {
    id: 'kotobukiya',
    labelKey: 'product.catalog.kotobukiya',
    filters: { category: 'model_kit', brand: 'kotobukiya' },
    items: [
      {
        name: 'Megami Device',
        filters: { category: 'model_kit', brand: 'kotobukiya', series: 'megami-device' },
      },
      {
        name: 'Frame Arms Girl',
        filters: { category: 'model_kit', brand: 'kotobukiya', series: 'frame-arms-girl' },
      },
      {
        name: 'Frame Arms',
        filters: { category: 'model_kit', brand: 'kotobukiya', series: 'frame-arms' },
      },
      {
        name: 'Hexa Gear',
        filters: { category: 'model_kit', brand: 'kotobukiya', series: 'hexa-gear' },
      },
    ],
  },
  {
    id: 'figure',
    labelKey: 'product.catalog.figure',
    filters: { category: 'figure' },
    items: [
      { name: 'Good Smile Company', filters: { category: 'figure', brand: 'good-smile' } },
      { name: 'Alter', filters: { category: 'figure', brand: 'alter' } },
      { name: 'Max Factory', filters: { category: 'figure', brand: 'max-factory' } },
      { name: 'MegaHouse', filters: { category: 'figure', brand: 'megahouse' } },
      { name: 'Kotobukiya', filters: { category: 'figure', brand: 'kotobukiya' } },
    ],
  },
  {
    id: 'action-figure',
    labelKey: 'product.catalog.actionFigure',
    filters: { category: 'action_figure' },
    items: [
      { name: 'S.H.Figuarts', filters: { category: 'action_figure', series: 'sh-figuarts' } },
      { name: 'figma', filters: { category: 'action_figure', series: 'figma' } },
      { name: 'MAFEX', filters: { category: 'action_figure', series: 'mafex' } },
      { name: 'Revoltech', filters: { category: 'action_figure', series: 'revoltech' } },
    ],
  },
];
