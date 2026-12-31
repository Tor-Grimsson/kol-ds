---
title: TypeInfoNib
description: The nib of the picked points as three numbers, with room for a style menu and buttons.
related: [TypeInfoLetter, TypeInfoSelection]
source: packages/component/src/organisms/TypeInfoBoxes.jsx
parts:
  - TypeInfoNib
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { TypeInfoNib } from '@kolkrabbi/kol-component'

<TypeInfoNib width={30} height={15} angle={45} numbers={{ setWidth, setHeight, setAngle }}>
  <StyleMenu />
</TypeInfoNib>
```

Give null for a number the picked points do not share, and it reads Mix until one is typed. Without `numbers` the box is read only. What you put inside it stands after the numbers.
