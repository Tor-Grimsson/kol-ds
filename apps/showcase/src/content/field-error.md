---
aka: [Field Error, Error text]
title: FieldError
description: What is wrong with a field, under it.
related: [LabeledControl, Input, Alert]
source: packages/component/src/atoms/FieldError.jsx
parts:
  - FieldError
examples:
  - basic
tags:
  - domain/components
---

```jsx
import FieldError from '@kolkrabbi/kol-component/atoms/FieldError'

<FieldError>The name is taken.</FieldError>
```

A LabeledControl draws it for you from its `error`, and an Input from an `error` with words. Use it on its own where neither is there, as for a job that failed. It is read out as it appears, and with no words it draws nothing.
