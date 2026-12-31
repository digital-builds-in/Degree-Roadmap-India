# Degree Roadmap

An interactive web application helping students explore bachelor's and master's degree pathways across India after 12th grade and graduation. It provides a flexible guide and maps out typical next steps, rough salary estimates, career demand, and eligibility criteria for various streams including PCM, PCB, Commerce, and Humanities.

**Live site:** https://digital-builds-in.github.io/Degree-Roadmap-India/

It currently lists 110 bachelor's pathways and 56 master's and PG routes.

## Features

- **Degree Map by Stream**: Interactive visualization of pathways categorized by subject streams (PCM, PCB, Commerce, Humanities).
- **Master's and PG Routes**: Detailed information on what comes after a bachelor's degree, including R&D, PhD, specialisations, and certifications.
- **Search Capabilities**: Fuzzy search functionality for finding specific degrees, exams, or careers.
- **Side-by-Side Comparison**: Compare multiple degrees at once, analyzing duration, entrance requirements, expected salaries, and more.
- **Responsive & Accessible Design**: Supports both dark and light modes, works seamlessly across devices (including large display mode), and respects system accessibility settings.

## Preview

![Screenshot of the App](screenshot.png)

## Data

The roadmap data is stored in `data.json`.

### What is and is not verified

- `sources` lists what has been checked against an outside page, with the date, the year it applies to and its limits. Most sources confirm only that an entrance exam exists and which courses use it.
- **Salary and demand figures have no recorded source.** Treat them as rough estimates.
- Eligibility marks, durations and institute lists are mostly unchecked. Confirm them with the admitting university or regulator.

To add a source, add an entry to `sources` with `name`, `url` (https), `checked` (YYYY-MM-DD), `year`, `confirms`, `limits`, and either `examMatch` or `entries`.

## Tests

```bash
node --test tests/*.test.mjs
```

## Local Development

The app works best when served via a local web server (instead of opening the `index.html` file directly) to properly fetch the `data.json` file.

You can use any simple HTTP server, for example:

```bash
# Using Python
python3 -m http.server 8080

# Using Node.js
npx http-server -p 8080
```

Then visit `http://localhost:8080` in your browser.

## Licence

Licensed under the [MIT License](LICENSE).
