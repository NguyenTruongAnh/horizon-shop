import en from '../../../../public/i18n/en.json';
import vi from '../../../../public/i18n/vi.json';

function listKeys(node: object, prefix = ''): string[] {
  return Object.entries(node).flatMap(([key, value]) =>
    typeof value === 'object' && value !== null
      ? listKeys(value, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  );
}

describe('translations', () => {
  it('have the same keys in vi.json and en.json', () => {
    expect(listKeys(en).sort()).toEqual(listKeys(vi).sort());
  });
});
