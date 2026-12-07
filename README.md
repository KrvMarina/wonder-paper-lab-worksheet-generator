# Wonder Paper Lab — Educational Worksheet Generator

A free, open-source, dependency-free tool for creating printable early-learning math worksheets. Teachers, parents and home educators can generate repeatable exercises and answer keys and save them as PDF using their browser's print dialog.

## Features (v0.1.0)
- Addition, subtraction, mixed arithmetic, and missing-number sequences
- US Letter and A4 page layout with 0.5-inch print margins
- Answer keys, customizable difficulty and question count
- Reproducible worksheets via a numeric seed
- No tracking, account, internet connection, or third-party dependencies

## Quick start

Requires Node.js 20 or later.

```bash
npm start
```

Visit http://localhost:3000, choose settings, and click **Create printable worksheet**. Use **Print → Save as PDF**. No native PDF engine is included in v0.1.0.

## Tests

```bash
npm test
```

## Roadmap
- [ ] More early-learning activity types (counting, matching, patterns)
- [ ] Localized UI and printable pages (English/Ukrainian)
- [ ] Accessible worksheet designs, large text options
- [ ] Additional drawing/cut-out templates, keeping art assets separate from code
- [ ] Optional downloadable standalone web version

## Contributing

Issues and pull requests are welcome. Please include a clear description, reproduction steps for bugs, and tests for logic changes. Do not upload copyrighted graphics or children's personal data.

## License

Code: MIT (see [LICENSE](LICENSE)). The Wonder Paper Lab name and any future separately published brand artwork are not automatically licensed under MIT. This repo contains no proprietary Etsy product files.
