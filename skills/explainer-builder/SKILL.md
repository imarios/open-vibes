---
name: explainer-builder
description: Builds an interactive visual explainer, one HTML page where the reader changes things and watches how a rule, process, pipeline or decision responds, instead of reading text. Use when asked for an explainer, a visual or interactive explanation, or a "how it works" page, or when an explanation has become too complex to follow.
version: 0.1.0
---

# Explainer Builder

The reader is confused or worried about something complex. After one minute on the page they should be able to say how it
works and predict what it does with a new case.

**Order of preference, for every point on the page:**
1. **Interactive picture:** the reader changes something and sees the result move. Always try this first.
2. **Still picture:** only when there is nothing to change, such as a plain count.
3. **Words:** only to label the other two.

**Not this skill:** results of a measurement or analysis are a report. A quick drawing in the chat needs no page.

## 1. Know the one question

Write down, before anything else:

- **The question** the page answers: "How does a parcel get its delivery company?"
- **The answer** in one sentence. If you can't write it, you don't understand the subject yet.
- **What confuses this reader.** Use what they asked, got wrong or worried about. Those cases must be on the page.

## 2. Get the facts from the real thing

- Read the code, settings or records that decide today. A document or your memory only tells you where to look.
- Give each part a status: **live**, **built but not live**, **on hold**, **proposed**. Say "live" only if you looked at the
  running system. If you saw only code or settings, say "on in the settings, not checked live" under the title.
- **For every safety net, schedule or alarm, find its on/off switch.** Code that exists may never run, and documents often
  describe it as if it does. If one is off, tell the person first: it may matter more than the page.
- For every number, keep the count, date, source, and what it doesn't cover.
- Two sources disagree? Settle it, or show the disagreement. Don't pick one silently.

## 3. Plan things to try, not sections

List what the reader must learn. Give each item a picture, and something to do with it. An item with no picture is probably fine print.

| What the reader must learn | Picture | What the reader does |
|---|---|---|
| How inputs become an outcome | **Live diagram**: inputs, lines, outcome, with controls | Picks an example, or changes any input |
| Who wins when two things conflict | Small face-offs: A against B, the loser crossed out | Swaps a side and sees who wins |
| How a rule treats different cases | One row per case, same columns, the deciding cell circled | Presses a row to load it in the live diagram |
| What is covered, and when | Bars over time or groups | Moves a date or picks a group: covered or not? |
| What happens over time (retries, waits) | Numbered steps with the wait between them, or bars up to the event | Steps or drags through time |
| How much, or how many are missing | 100 dots, or one bar | Switches between groups, or before and after |
| What happens next | A track with stops and "We are here" | Presses a stop to see what it needs |
| What not to do | An icon and up to eight words | Turns the mistake on and sees what breaks |

**Interaction must teach.** Changing something has to change the answer, or show why it doesn't. Tabs, hover notes and
animations that only reveal more text don't count. The main point must show without pressing anything, and nothing may
depend on hovering: phones can't.

Each fact goes in one picture. Most subjects need three to six pictures. More means the page answers two questions.

**Show the first screen early.** When the live diagram works, send it to the person before building the rest. Whether they
like the format is something only they can tell you, and no amount of fact-checking finds it out.

## 4. Build the live diagram first

Start from `assets/starter.html`: a working page with named examples, controls, connecting lines and one-line reasons.
Replace the subject, rule, examples and look. It opens on an example, never empty.

The starter fits "several inputs, one outcome". **Several outcomes** (it retries, it gives up, an alarm goes off)? Give each its
own box, and draw a line only from an input that counts for that box. Its table of cases is optional: keep it only if
comparing cases side by side teaches something the live diagram doesn't.

- **Copy the real rule exactly** into one function, and name its source in a comment. Don't simplify the rule to suit the drawing.
- **Examples are situations, not settings:** "A gift to an island", not "Case 3". Include the surprising ones and one where nothing is decided.
- **Show the same fields in every example,** also the ones that are empty or don't decide. Mark the one that decides.
- **Show the losers too.** Solid line: it counted. Dashed: overruled. Dotted: no effect here. Add a word, not color alone.
- **Color means one thing.** One color per outcome or category, the same everywhere on the page.
- **Answer at once.** The picture changes the moment an input does. No "Calculate" button. Works by touch and keyboard.
- **One line says why** the result came out this way.

## 5. Keep the words down

- At most 25 words in any block, and about 400 on the page before anything is opened. Below 300 is better.
- Everyday words. No code names, abbreviations or internal terms unless the reader uses them. Give an icon a label.
- Headings say the point: "The job wins over the company", not "Precedence".
- **A limit that changes how to read a number stays beside it,** in a few words: "Graded by another AI".
- Everything else goes in one closed "The fine print" at the end, at most 40 words an item: sources, dates, exceptions, where the rules live.
- Cards with a heading and a paragraph are text, not pictures. If the page is a grid of them, go back to step 3.

One self-contained file: no outside fonts or libraries, readable in light and dark, usable on a phone.

## 6. Check it

1. **The rule.** Run every combination of inputs through the page's rule and through the real code, and compare. Have the rule
   return short codes, apart from the wording, and call it from Playwright. For waits and retries, give the real code a
   stand-in clock and stand-ins for the services it calls. If the real code can't be run, compare against results worked out from it by hand, and say so.
2. **The page.** Fix everything this reports:
   ```bash
   node <skill folder>/scripts/check_page.mjs page.html --out shots --playwright <a folder that has Playwright installed>
   ```
3. **Your eyes.** Use the page yourself: change every control and see that the picture answers. Then look at the screenshots. Can you follow a line from an input to the outcome? Does any part look like a wall of text? When a row of
   steps wraps, does an arrow point at nothing?
4. **A cold reader,** if you can start a subagent. Give it only the screenshots, and ask: "What is the answer in one sentence?
   What would happen in this case?" for a case that is not on the page. If it gets that wrong, fix the picture, not the caption.

Checking facts again and again doesn't fix the wrong format. If the person says it is too much text, redraw. Don't trim.

## 7. Hand it over, and keep it true

- Say what the page shows in two or three lines, and what you could not check.
- Name in the fine print the files or records the page rests on. When one of those changes, the page must too.
- When updating: check every status and number again, not only the new part, and take away what no longer matters.
