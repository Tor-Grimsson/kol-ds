---
title: The fourth walk
type: reference
status: draft
created: 2026-12-17
updated: 2026-12-17
description: His walk against shadcn pages
aliases:
  - fourth-walk
tags:
  - domain/showcase
  - domain/components
related:
  - "[[INDEX|The new showcase]]"
  - "[[03-third-walk|The third walk]]"
  - "[[05-one-box|One box]]"
---

# The fourth walk

His walk on 2026-12-16 and 2026-12-17, set beside shadcn's pages. His words are quoted whole, with his pictures under them; what he pasted from shadcn is left out. Plan numbers are phases in `.kol/llm-context/plan-2026-12-16-small-kol-code.md`. Built means built in the showcase, not published.

| Topic | Phase | Built |
|---|---|---|
| Cleared pages, the info card, View Code | 2.40, 2.41, 2.42 | A green dot marks a cleared page in the left list. The info card names link to their pages and fold after eight; F shows it and Y shows the YAML. Button is a control and an atom. View Code keeps its fill on hover and shows a line. |
| 32 high, 8 corners, one stop too bright | 2.42, 2.43 | A corner is a quarter of the height, to the step of 4: 32 has 8. On is one step over hover, from one ladder. |
| Selected, ToggleGroup, Exclusive | 2.41, 2.42 | The States page under Docs shows the one ladder every button and toggle reads. ToggleGroup is quiet ink at rest and brightens its words on hover. The example is called Exclusive. |
| Radius all over | 2.43 | The rule above, in 09-sizes. |
| Input, CodeBlock, Letter | 2.44, 2.48 | Input opens on API Key. Letter and Unit are one example, Geometry. |
| Focus and selection | 2.44, 2.33 | A focused field shows a faint 1px line. Selected text is a soft blue and keeps its ink. |
| Icons and inline code | 2.46 | Every icon takes the solid ink. Inline code is TG Rot Mono. |
| Geometry and units | 2.44 | One FieldPair example; a unit stands in the value, as 0° and 10%. |
| The button inside a field, one search | 2.44, 2.45 | A button inside a field is 24 with corners of 4 and no fill. The top bar and Input share one search: 32 high, icon 16, text 14, 12 at the sides. |
| Field | 2.47, 2.33 | Field and its parts, with eight examples; Input has no form example. Menus open the right way and follow on scroll. |
| File tree and sidebar | 2.49, 3.2 | Not in this run: Files, Tree and NavRow, and the sidebar block. |
| Skeleton | 2.49 | Avatar, form and table join card and list. |
| Slider | 2.32 | No box round the track, a 4 track and 12 thumb with a ring on hover; range, vertical, controlled and disabled. |
| CodeBlock | 2.48 | Wrap, download and copy in a header, or floating without one. |
| The dark button, markdown, a terminal | 2.48 | Terminal colors from the escape codes; markdown stays as an example. |
| Collapsible and corners | 2.49 | A Corners example: one field opens to four. |
| Combobox | 2.49 | One and many, a clear button, and the arrow keys. |
| Command | 2.49 | Groups, and a long list that scrolls. |
| Context menu | 2.49 | Groups, icons, checks, a red row, at the pointer. |
| Dialog, drawer, menubar, messages | 2.33, 2.34, PARKED | A share link and a footer that stays. MenuBar walks with the arrow keys. Messages are parked. |
| Table and tabs | 2.35, set 5 | Not in this run. |
| Navigation menu, questionnaire, sheet | PARKED, 2.34 | The sheet is our Rail: it floats 8 in with corners of 16 over a blurred page. |
| His ask | 2.49 | Each of these, beside what we have, is 2.49. |

## The parts

### 1. Cleared pages, the info card, View Code

> ok can we label our work? so if we put green dot by a page it clered? and not to be touched unless opened again, to keep track?
>
> also button is 'Drawn with' IconLoader? much rather then 'kbd'? 
>
> also I dont like this why are we using tags in containers? dont we have uncontained tags? aka. hyperlinks? just normal hover over link, get underline and pop to thing? I also dont like that it doesnt take you to the thing, it just puts it in search?
>
> Also button IS Control. and button is CORE 
> And when so many 'Draws it' then why not just fold it like Code? then click to show all? it wouldnt also be so much if it was without containers? f.e. button link? the hover state is back to before the session? grey hover, we dont want that, we wanted this particular button to show border on hover remember? with no change to bg.
>
> Hover doent feel right. surely we can reference something? I was trying to find css but its very minimal. but if you check their pressed state: 
>
> (He pasted a piece of shadcn here.)
>
>
> does this tell you something useful?

![[_assets/fourth-walk/435.png|480]]
![[_assets/fourth-walk/436.png|480]]
![[_assets/fourth-walk/438.png|480]]
![[_assets/fourth-walk/437.png|480]]

**Built:** A green dot marks a cleared page in the left list. The info card names link to their pages and fold after eight; F shows it and Y shows the YAML. Button is a control and an atom. View Code keeps its fill on hover and shows a line. (2.40, 2.41, 2.42)

### 2. 32 high, 8 corners, one stop too bright

> should this be 32 rather then 28? and should we adopt 8px rounding
> and is this maybe 1 stop too bright?

![[_assets/fourth-walk/440.png|480]]
![[_assets/fourth-walk/441.png|480]]
![[_assets/fourth-walk/442.png|480]]

**Built:** A corner is a quarter of the height, to the step of 4: 32 has 8. On is one step over hover, from one ladder. (2.42, 2.43)

### 3. Selected, ToggleGroup, Exclusive

> is light 'selected'? its again one stop too much toggle group import toggle group, butwhat is toggle group? is it button group? not according to this -- also what is that, F shortcut for 'connections'? how do I get yaml frontmatter metadata?
>
> I might here probably take opaciyy down if nothing is selected, such that you could A hover state increase opacity not of bg but of letter, then also keep it on if toggled on? also called, exclusive, mutually exclusive, or one-hot, thoguht exclusive is better then 'One at a time' IMO its selected is too bright.
>
> do we have a page dedicated to hover selected, clicked, and all the states? seems like we are doing the same thing multiple times? cant we set this once?
>
> radius all over? can we say 32px at 8px radius is the goal? and we calculate from that to get the other rounded values?

![[_assets/fourth-walk/443.png|480]]
![[_assets/fourth-walk/444.png|480]]
![[_assets/fourth-walk/445.png|480]]
![[_assets/fourth-walk/446.png|480]]
![[_assets/fourth-walk/447.png|480]]
![[_assets/fourth-walk/448.png|480]]
![[_assets/fourth-walk/449.png|480]]

**Built:** The States page under Docs shows the one ladder every button and toggle reads. ToggleGroup is quiet ink at rest and brightens its words on hover. The example is called Exclusive. (2.41, 2.42)

### 4. Radius all over

> make input Label 'API Key' then 'sk-...' and caption or whatever below 'Your API key is encrypted and stored securely.' so it looks like this
>
> why is this different? how many variants does code block have? 
>
> then these Text input
> this is importing Filed Pair but you call it 'letter'? I would call it Canvas or Geometry or? whatever XY MATH word we think of, but 'Letter' is stupid. doesnt make sense. because they are letteers? guees what , everythign has letters.

![[_assets/fourth-walk/450.png|480]]
![[_assets/fourth-walk/451.png|480]]
![[_assets/fourth-walk/452.png|480]]

**Built:** The rule above, in 09-sizes. (2.43)

### 5. Input, CodeBlock, Letter

> in fxr we give input almost invisible so faint border on selected we can have X or corner and degree 
> figma uses a much more pronounced selected state 
> and while we use this UGLY AF select text, it sholdu be blue text select maybe we shoud use blue border for select state?

![[_assets/fourth-walk/453.png|480]]
![[_assets/fourth-walk/454.png|480]]
![[_assets/fourth-walk/455.png|480]]
![[_assets/fourth-walk/456.png|480]]
![[_assets/fourth-walk/457.png|480]]

**Built:** Input opens on API Key. Letter and Unit are one example, Geometry. (2.44, 2.48)

### 6. Focus and selection

> its not allowed to use fg-* on icons, otherwise icons break with opacity stacks
> this is inline code token style? why are we not using tg-rot-mono?

![[_assets/fourth-walk/458.png|480]]

**Built:** A focused field shows a faint 1px line. Selected text is a soft blue and keeps its ink. (2.44, 2.33)

### 7. Icons and inline code

> this seems same as letter, oh now i get it, you actually mean LETTER instead of icon. well I still dont think we should need to define it 2 times, its called FieldPair in both? 
> Unit sets ° as a unit thats set. I dont know if anyone does that, its best to just 0° like you would persentage 10%
>
> dunno?

![[_assets/fourth-walk/459.png|480]]

**Built:** Every icon takes the solid ink. Inline code is TG Rot Mono. (2.46)

### 8. Geometry and units

> the button container inside is too big 24 fits? not sure why this is different color?
>
> theres a search in the nav bar 32px tall 18px icon 11px inter.
>
> but the 'Group' uses 14px , 12px left right padding while top nav search has 7px padding.
>
> I thought we talked about unifying search?

![[_assets/fourth-walk/460.png|480]]
![[_assets/fourth-walk/461.png|480]]
![[_assets/fourth-walk/462.png|480]]
![[_assets/fourth-walk/463.png|480]]

**Built:** One FieldPair example; a unit stands in the value, as 0° and 10%. (2.44)

### 9. The button inside a field, one search

> not sure this 'Form' is 'input' its more like layout? maybe what shadcn calls 'Field'? "Combine labels, controls, and help text to compose accessible form fields and grouped inputs."
>
> also notice super smooth dropdown 1. 2. 3.
> its follows the viewport, opens correct direction and is just super smooth.
>
>
>
> (He pasted a piece of shadcn here.)
>
>
>
>
> (He pasted a piece of shadcn here.)
>
>
> and heres everything, Forms, Text-area, Select, Range Slider, Fieldset, Checkbox, Radio, Switch, Choice Card, Field Group,
>
> I think this one is really important https://ui.shadcn.com/docs/components/base/field

![[_assets/fourth-walk/465.png|480]]
![[_assets/fourth-walk/466.png|480]]
![[_assets/fourth-walk/467.png|480]]
![[_assets/fourth-walk/470.png|480]]
![[_assets/fourth-walk/471.png|480]]
![[_assets/fourth-walk/472.png|480]]
![[_assets/fourth-walk/473.png|480]]
![[_assets/fourth-walk/474.png|480]]

**Built:** A button inside a field is 24 with corners of 4 and no fill. The top bar and Input share one search: 32 high, icon 16, text 14, 12 at the sides. (2.44, 2.45)

### 10. Field

> btw heres Filetree to reference https://ui.shadcn.com/docs/ai-elements/base/file-tree
>
> it solves into sidebar where you move the 'file-tree'
>
> they take our ascii diagram futher with this component anatomy, 
> this is worth reading https://ui.shadcn.com/docs/components/base/sidebar

![[_assets/fourth-walk/464.png|480]]
![[_assets/fourth-walk/475.png|480]]
![[_assets/fourth-walk/476.png|480]]
![[_assets/fourth-walk/477.png|480]]

**Built:** Field and its parts, with eight examples; Input has no form example. Menus open the right way and follow on scroll. (2.47, 2.33)

### 11. File tree and sidebar

> they have 8 skeletons , we have 3.


**Built:** Not in this run: Files, Tree and NavRow, and the sidebar block. (2.49, 3.2)

### 12. Skeleton

> https://ui.shadcn.com/docs/components/base/slider 
>
> their slider is like our but their page is immaculate slider, range, multi array, vertical controlled
>
> short and sweet,

![[_assets/fourth-walk/478.png|480]]
![[_assets/fourth-walk/479.png|480]]
![[_assets/fourth-walk/480.png|480]]
![[_assets/fourth-walk/481.png|480]]

**Built:** Avatar, form and table join card and list. (2.49)

### 13. Slider

> look at codeblock it has 3 buttons 1. wraps the code to container
> 2. download literally opens files to save as extention <code> file.
> 3. and copy 
> https://ui.shadcn.com/docs/components/base/code-block worth a read

![[_assets/fourth-walk/482.png|480]]
![[_assets/fourth-walk/483.png|480]]
![[_assets/fourth-walk/485.png|480]]
![[_assets/fourth-walk/484.png|480]]

**Built:** No box round the track, a 4 track and 12 thumb with a ring on hover; range, vertical, controlled and disabled. (2.32)

### 14. CodeBlock

> I think this is much nicer then our dark blaaa button markdown
>
> related to this, we did make a terminal cli in kol-website, at some point maybe we'd want that with the codeblock?

![[_assets/fourth-walk/486.png|480]]
![[_assets/fourth-walk/487.png|480]]
![[_assets/fourth-walk/488.png|480]]
![[_assets/fourth-walk/489.png|480]]

**Built:** Wrap, download and copy in a header, or floating without one. (2.48)

### 15. The dark button, markdown, a terminal

> collapsable is good for space avareness in f.e. fxr? and chess. another way of folding info and control.
>
> and Field what we had been doing with input, they call it because they split up/down left/right to each conrner
> of course figma does the same from one input to -> all 4

![[_assets/fourth-walk/490.png|480]]
![[_assets/fourth-walk/491.png|480]]
![[_assets/fourth-walk/492.png|480]]
![[_assets/fourth-walk/493.png|480]]
![[_assets/fourth-walk/494.png|480]]
![[_assets/fourth-walk/495.png|480]]

**Built:** Terminal colors from the escape codes; markdown stays as an example. (2.48)

### 16. Collapsible and corners

> another file tree reference is in https://ui.shadcn.com/docs/components/base/collapsible


**Built:** A Corners example: one field opens to four. (2.49)

### 17. Combobox

> they also use combobox https://ui.shadcn.com/docs/components/base/combobox
>
> for 'select' like single and multi clear button

![[_assets/fourth-walk/496.png|480]]
![[_assets/fourth-walk/497.png|480]]

**Built:** One and many, a clear button, and the arrow keys. (2.49)

### 18. Command

> then they put all modals, what we call command overlay? they call it 'Command' https://ui.shadcn.com/docs/components/base/command groups scrollable list

![[_assets/fourth-walk/498.png|480]]
![[_assets/fourth-walk/499.png|480]]
![[_assets/fourth-walk/500.png|480]]
![[_assets/fourth-walk/501.png|480]]
![[_assets/fourth-walk/502.png|480]]

**Built:** Groups, and a long list that scrolls. (2.49)

### 19. Context menu

> https://ui.shadcn.com/docs/components/base/context-menu
>
> this is also smart groups icons checkboxes edits and from where relative to mouse it opens

![[_assets/fourth-walk/503.png|480]]
![[_assets/fourth-walk/504.png|480]]
![[_assets/fourth-walk/505.png|480]]
![[_assets/fourth-walk/506.png|480]]
![[_assets/fourth-walk/507.png|480]]
![[_assets/fourth-walk/508.png|480]]
![[_assets/fourth-walk/509.png|480]]

**Built:** Groups, icons, checks, a red row, at the pointer. (2.49)

### 20. Dialog, drawer, menubar, messages

> Dialog open on menu. share link Sticky Footer Drawer
> Their menubar 
> Message Scroller https://ui.shadcn.com/docs/components/base/message-scroller
> Group Chat
> message

![[_assets/fourth-walk/510.png|480]]
![[_assets/fourth-walk/511.png|480]]
![[_assets/fourth-walk/512.png|480]]
![[_assets/fourth-walk/513.png|480]]
![[_assets/fourth-walk/514.png|480]]
![[_assets/fourth-walk/515.png|480]]
![[_assets/fourth-walk/516.png|480]]
![[_assets/fourth-walk/517.png|480]]
![[_assets/fourth-walk/518.png|480]]
![[_assets/fourth-walk/519.png|480]]

**Built:** A share link and a footer that stays. MenuBar walks with the arrow keys. Messages are parked. (2.33, 2.34, PARKED)

### 21. Table and tabs

> lastly Table https://ui.shadcn.com/docs/components/base/table 
>
> and https://ui.shadcn.com/docs/components/base/tabs is good.

![[_assets/fourth-walk/520.png|480]]
![[_assets/fourth-walk/521.png|480]]
![[_assets/fourth-walk/522.png|480]]

**Built:** Not in this run. (2.35, set 5)

### 22. Navigation menu, questionnaire, sheet

> I think pages like navigation-menu, questionnaire, radio group are also helpful.


**Built:** The sheet is our Rail: it floats 8 in with corners of 16 over a blurred page. (PARKED, 2.34)

### 23. His ask

> what they call base/sheet is our rail. so we keep those on hand. like theirs. 
>
>
> ok Im done, I basically saying can we account for these as a priority, and see where what we have in our code falls there into?


**Built:** Each of these, beside what we have, is 2.49. (2.49)
