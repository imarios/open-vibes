---
name: report-builder
description: Use when asked to write a report, write-up, or summary of findings from something analyzed or measured — performance benchmarks, technology evaluations or comparisons, product telemetry, usage metrics, experiment or A/B test results. Also use when turning analysis output, notebooks, or data files into a document for others to read.
version: 0.1.0
---

# Report Builder

A report tells the reader what we found, then shows the evidence. No suspense anywhere.

## Format

- **HTML by default.** One self-contained file. Start from `assets/report-template.html`.
- **Worked example:** `assets/example-report.html`, a full report on public energy data that follows every rule here. Read it for tone, density, and how sections chain together; don't copy its content.
- **Markdown only when asked.** Same structure; charts become images or a small table, accordions become `<details>`, tabs become `###` subsections.

## Structure

Every report follows this order.

### 1. Title

States what the report is about. Plain and descriptive.

- Good: "Evaluation of PostgreSQL as a Graph Database"
- Good: "Checkout Latency After the March Cache Rollout"
- Bad: "Three Questions, One Approach" — clever, vague, tells the reader nothing.

No wordplay, no puns, no teaser phrasing.

### 2. Summary

Directly under the title. A casual reader stops here and still leaves with the message.

- Short. Simple words. 3–5 sentences.
- Lead with the conclusion. Never build toward a reveal.
- At most three numbers in the whole summary — prose and key-number tiles combined, comparison tiles included. Ideally one. Years and dates don't count. Pick the ones the reader should remember and make them prominent (`.key-number`); everything else waits for the body.
- Hook interest by stating why the result matters, not by withholding it.
- End with a one-line jump bar linking to **Experimental setup** and **Limitations and known gaps** (`.jump-links`), so a skeptical reader can check them before reading on. Omit a link if the section doesn't exist.

### 3. Headline chart (optional)

Right after the summary, one line or bar chart that shows the main message at a glance.

- It must tell the same story as the summary. A reader who only sees the chart gets the point.
- Title the chart with the takeaway ("Postgres is 4× slower beyond 3 hops"), not the axes ("Latency vs hops"). Use `.chart-title`; the caption holds units and definitions.
- Highlight the series that carry the message (usually one, sometimes two or three); mute the rest.
- If no data makes the point clearly, skip it. Do not force a chart.

### 4. Main body

A sequence of sections.

**Every section must earn its place.** It answers a question the reader would actually ask after the summary, and its answer supports or qualifies the main message. If a section doesn't move the narrative forward, cut it — even if the analysis was interesting or took effort. Order sections so each answer leads naturally to the next question.

Each section:

1. **Heading.** Can be a question ("Does Postgres keep up past 3 hops?").
2. **The question, if the heading isn't one.** One line: "This section answers: …". Skip it when the heading is already the question.
3. **The answer, immediately.** One or two sentences, with the one or two numbers that matter. Full spoiler.
4. **Visual.** The chart or small figure that backs the answer.
5. **Short description.** What to notice in the visual, caveats, contrasts. A paragraph, not an essay; a few numbers at most. Further detail goes in the accordion, not here.
6. **Details (optional).** Anything a casual reader won't absorb — full tables, raw numbers, per-run results — goes in a collapsed accordion (`<details>`), closed by default.

### 5. Experimental setup

Required when the results depend on a methodology, configurations, or environment that isn't documented elsewhere. If it is, link to that source in one line instead.

Cover what someone needs to judge or reproduce the results. Pick what applies: data source and time window, sample size, hardware and software versions, configurations compared, how each metric was measured, number of runs. Prefer a short list or small table; push long config dumps into an accordion.

### 6. Limitations and known gaps

Always the last section. State plainly what the data can't tell us, what we didn't test, and anything that could change the conclusion (small samples, synthetic data, missing configurations, known measurement noise). Short bullets.

## Handling many results

- **Combine when it tells one story.** Results across setups, datasets, or configurations go in one figure (grouped bars, multiple lines, small multiples) if the contrast is the point.
- **Use tabs when each combination needs its own explanation.** Tabs sit inside a section, after the section's answer, in place of its single visual. One tab per setup/dataset, each with its own one-line finding, chart, and short note. The section's description and details accordion follow the tabs. The first tab is the most representative one.
- **Keep large tables out of the flow.** Show the few numbers that matter inline; put the full table in an accordion.

## Writing style

- Plain words. Short sentences. Define jargon once or avoid it.
- Every claim has a number, and every number has a unit and a comparison point ("38 ms, vs 9 ms on Neo4j").
- Be careful with "X accounts for N% of the change" when some components moved the other way: a net share can hide that another component added more. Prefer absolute contributions.
- Don't explain causes the data doesn't show. If a cause is plausible but untested, say so or leave it for Limitations.
- Don't open with methodology. Sections reference the setup by name ("on the large dataset"); the details live in Experimental setup.

## Theme

Keep the template's theme; don't restyle per report. It aims for a clean, journal-like look: white background, serif body text for reading, sans-serif for headings, numbers, and figures, thin rules, no shadows or gradients.

- **Light by default.** Use dark only when asked: set `<html data-theme="dark">`. Don't follow the OS setting.
- **Colors come from CSS variables.** Charts read them too, so a theme switch needs no chart changes.
- **Okabe–Ito palette** (colorblind-safe): `--accent` for the main finding, `--accent-2` and `--accent-3` only when a chart genuinely compares two or three highlighted series, `--context` gray for everything else.

## Charts

- Use Chart.js from the template (pinned CDN). Fall back to inline SVG if the report must work offline.
- Register every canvas in the template's `CHARTS` map. Charts render when visible, so ones inside tabs size correctly; a canvas without an entry logs a console error.
- Line for trends over an ordered axis (time, size, load). Bar for comparing categories.
- Label axes with units. Start bar axes at zero. Direct-label lines instead of a legend: the template's `endLabels` plugin labels each line at its last point.
- Use `.chart.tall` (440px) when many series or categories would be cramped at the default 320px.
- One accent color for the main finding; `--context` gray for the rest. When several context series share a chart, tell them apart with line width, dash pattern, or direct labels — not more colors.
- Embed the data in the HTML so the file stands alone.

## Before delivering

- [ ] Title says what the report is about, no wordplay
- [ ] Summary alone conveys the conclusion, with no more than 3 numbers in total
- [ ] Headline chart (if present) matches the summary's message
- [ ] Every section states its question and answers it before showing evidence, with one or two numbers in the answer
- [ ] Each section answers an important question and adds to the narrative; nothing is there just because it was computed
- [ ] No large tables in the main flow; details are collapsed
- [ ] Combined figures where results contrast cleanly; tabs where they don't
- [ ] Summary ends with links to Experimental setup and Limitations and known gaps (where they exist)
- [ ] Experimental setup section present, or a link to where the setup is documented
- [ ] Ends with Limitations and known gaps
- [ ] Every number traces back to the data; nothing invented or rounded misleadingly
- [ ] No causal claims the data doesn't show
- [ ] The HTML opens in a browser with no console errors, every chart renders (open each tab; wait for animations before judging a screenshot), and no template placeholder remains
