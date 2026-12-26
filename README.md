# I Need to Go to Nursing School

A directory that helps nursing students compare admission requirements, deadlines and scoring rules. It is planned for ineedtogotonursingschool.com.

## What is here

- `dist/` is the website. It holds the source files (`app.js`, `data.js`, `style.css` and others) and the pages built from them.
- `dist/listings.js` holds the basic listings outside California: school, city, program type and website.
- `dist/details.js` holds the entry requirements we have checked for programs in `listings.js`.
- `build.cjs` builds the pages in `dist/`.
- `test.cjs` checks the data, links and calculators.
- `California-review.csv` lists the California programs and which ones still need checking.

## Build and test

Use Node 22 or newer. There is nothing to install.

```
node build.cjs
node test.cjs
```

## Preview on a computer

```
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Then open http://127.0.0.1:8000/. Opening `index.html` as a file does not work, because the links start at the top of the site.

## Editing the data

Add new programs to the end of `rows` in `dist/data.js`. Do not reorder existing rows, because saved schools, tests and articles use their position. The same goes for the lines in `dist/listings.js`, which start at position 1000.

School requirements change. Some profiles are incomplete, so confirm details with the school.

## Publishing

Every change to the `main` branch is built, tested and published to GitHub Pages by `.github/workflows/pages.yml`. If a test fails, the live site stays as it was.
