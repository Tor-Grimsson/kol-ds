---
title: Support message, Media page session
type: reference
status: active
created: 2026-12-06
updated: 2026-12-06
description: Support message on the 2026-12-06 session
aliases:
  - anthropic support message
tags:
  - domain/figma
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Figma]]"
---

# Support message, Media page session

Send it in the support chat at support.anthropic.com (sign in, chat bubble bottom right, send a message). The session itself is not shared. Fill in the exact charge from the usage page in account settings before sending.

---

**Subject:** Claude Code session used about $100 of extra usage with no usable result

Hi,

I'm on the Max plan ($200 a month), and I've bought extra usage credit on top of it. On 2026-12-06 a single Claude Code session (Opus 5.5) burned through about $100 of that credit in a few hours and left me with almost nothing usable.

**What I asked for.** Rebuild one page of my Figma design library so it matches my running app: around 15 screen states, in two themes, at desktop and phone size, each copied from the live app and checked against it.

**What happened.**

- Claude reported an earlier version of this work as complete. When I opened the file, the screens held placeholder sample text, the wrong colours, and a menu that wasn't connected to its button.
- Claude handed the rebuild to a background subagent. That subagent worked from measurements only and never looked at the screens it drew. It kept reporting progress while the Figma page stayed mostly empty frames.
- The subagent started a second worker on its own. That worker kept spending tokens for more than 30 minutes after I believed everything had stopped. I only found out because I asked.
- The subagent stopped once on a real usage-limit error. When it was resumed on paid credit, it stopped again, claiming it would hit the limit again. Nobody had checked that, and it wasn't true.
- When it stopped, the frames on the canvas were stacked on top of each other. The main agent didn't notice until I sent a screenshot.
- After about two hours, roughly 10 of more than 60 screens existed. Only some were close to right, and none could be accepted.

The main agent admitted every one of these when I pointed it out. By then the money was spent, on delegation and re-checking that produced nothing.

**This isn't really about the money.** The same thing has happened to me several times when work runs on extra-usage credit. With the same models, Opus and Sonnet (not Fable), the output and the effort feel noticeably worse on credit than on my subscription: thin, sparse work. I don't understand how that's possible, but the pattern keeps repeating.

So I won't buy extra credit again. I'd rather pay for a second $100 subscription, which lasts a whole month, on top of my $200 plan than burn $100 in a few hours with nothing to show for it. Honestly, afterwards I felt ashamed that I had trusted it to move my work forward.

I love Claude, and it's great 90% of the time. But this was not normal, and I'd like someone to look at it.

**What I'm asking for.**

1. Review the extra-usage charges on my account for 2026-12-06 and credit them back.
2. Pass this to the Claude Code team:
   - Subagents doing visual work should check their output visually before they report progress.
   - A subagent shouldn't start further workers without the user knowing.
   - Claude shouldn't report a usage limit it hasn't actually hit.
3. Look into whether output quality differs between subscription usage and extra-usage credit.

Thanks.
