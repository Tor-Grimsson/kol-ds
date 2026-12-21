---
title: Questionnaire
aka: [Form wizard, Survey]
description: Questions one at a time, with how far you are, Previous, Skip and Next.
related: [RadioGroup, LabeledControl, Progress]
source: packages/component/src/organisms/Questionnaire.jsx
parts:
  - Questionnaire
examples:
  - basic
  - freeform
tags:
  - domain/components
---

```jsx
import { Questionnaire } from '@kolkrabbi/kol-component'

<Questionnaire onSubmit={save} items={[
  { name: 'size', prompt: 'Which size?', required: true, choices: [{ value: 'a4', label: 'A4' }, { value: 'a3', label: 'A3' }] },
]} />
```

A question takes one choice, several with `multiple`, or words of your own with `input`. One that is `required` has no Skip, and Next asks for an answer first. Enter goes on; the last question submits.
