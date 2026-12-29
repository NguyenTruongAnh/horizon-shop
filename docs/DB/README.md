# Database
Status: not started. This file only lists what is already known.

## Known
- Probably MySQL (not final). The frontend never depends on this choice.
- Data to store: products, their images, brands and series. Fields and rules:
  docs/business.md.
- Brands and series are rows, not fixed values in code; slugs are unique.
- Prices are integers in VND.
- Search ignores case and Vietnamese accents: consider it when choosing the
  collation.

## Undecided: ask before choosing
- Database engine and version, schema, migrations, backups.
