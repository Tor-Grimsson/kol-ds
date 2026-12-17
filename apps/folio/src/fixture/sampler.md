---
title: "A Markdown sampler"
date: 2026-11-05
lang: en
---

# A Markdown sampler

Every block the reader draws, on one page, in the folio markdown set. The rest of the library is the made-up studio Ferrow Works. Links go to the [harbour drawings](/library/vault/illustrations/01-harbour-series) and [[tin-bio-en|a wikilink to the band's bio]].

A second paragraph, long enough to wrap at the measure, with **strong text**, *emphasis*, ***both together***, ~~a struck word~~ and `inline code`. The Aa setting sizes the reading text, and every block below follows it.

## Headings

### A third-level heading

Text under it.

#### A fourth-level heading

Text under that.

## Lists

- A bullet
- A second, with `inline code`
  - a nested bullet
  - and another
- A bullet long enough to wrap, so the hanging indent shows where its second line starts.

1. One
2. Two
3. Three, with **strong text**

## A quote

> The quote sits between the lede and the body in size. It runs to two lines at the measure so its leading shows.

## A table

| Place | What it holds | Books |
| --- | --- | ---: |
| Studio | the business | 6 |
| Self | resumes and letters | 9 |
| Work | art, music, prints | 14 |

## Code

```js
export const tide = (hour) => Math.sin((hour / 12.4) * Math.PI * 2)
```

```css
[data-markdown="folio"] { --kol-md-scale: 1; }
```

Indented by four spaces, a passage reads as code:

    The 7:40 leaves on time,
    the 8:15 when it can.

## An image

![[invitation-2017-05-en-lamp-house.jpg|The Lamp House invitation, 2017]]

## A video

[Harbour, a short film](pictures:media/harbour-film.mp4)

## A sound

[A tone, Low Weather](pictures:media/harbour-tone.mp3)

## A PDF

[harbour-notes.pdf](pictures:media/harbour-notes.pdf)

## A footnote

A sentence with a note.[^1]

---

#### The end

[^1]: The note, in the footnote style.
