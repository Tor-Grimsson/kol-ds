---
title: The third walk
type: reference
status: draft
created: 2026-12-16
updated: 2026-12-16
description: His walk of the built pages
aliases:
  - third-walk
tags:
  - domain/showcase
  - domain/components
related:
  - "[[INDEX|The new showcase]]"
  - "[[01-tools-walk|The Tools walk]]"
  - "[[02-core-walk|The Core walk]]"
  - "[[04-fourth-walk|The fourth walk]]"
---

# The third walk

His walk through the built pages on 2026-12-16, after [[01-tools-walk|the Tools walk]] and [[02-core-walk|the Core walk]]. His words are quoted whole, with his pictures under them. Nothing here is built. Plan numbers are phases in `.kol/llm-context/plan-2026-12-16-small-kol-code.md`.

## Earlier notes

Every page was opened in dark and its first four previews looked at. What was looked at but not pressed is not counted as done. These did not hold.

| Note | What is on the page |
|---|---|
| [[01-tools-walk\|Bezier]] | The pen and the bend are missing |
| [[01-tools-walk\|ColorPicker]] | The dropdowns inside still have a border |
| [[01-tools-walk\|FunctionPlot]] | The first fills its box, the other two are tiny |
| [[01-tools-walk\|Stroke]] | Small, and its dropdowns have borders |
| [[01-tools-walk\|TransformationsPanel]] | Small, and its dropdown has a border |
| [[01-tools-walk\|TypeTester]] | The slider you called ugly is still there |
| [[02-core-walk\|Carousel]] | Large now, but it ends below the fold |
| [[02-core-walk\|ButtonSplit]] | The icon one and the two in PaletteGenerator are not drawn as Copy Page |
| [[02-core-walk\|Card]] | Edit stands in from the card's edge |
| [[02-core-walk\|CodeBlock]] | Hidden on the Rich text page |
| [[02-core-walk\|LinkPreview]] | It has its picture, and the picture runs out of the preview |
| [[02-core-walk\|MediaPlayer]] | The bar is tight, the player ends below the fold |
| [[02-core-walk\|Menu]] | It still does not say what sets it apart from Dropdown |
| [[02-core-walk\|DatePicker]] | It closes on a pick, and its days touch |
| [[02-core-walk\|Tooltip]] | It says where to hover, and the tip opens far from the pointer |
| [[02-core-walk\|Stepper]] | The border is gone, the cursor goes when you step |
| [[02-core-walk\|IconLoader]] | Icons in use became three unrelated things |
| [[02-core-walk\|Breadcrumb]] | 14 in the first preview, small again under Slash |
| [[02-core-walk\|Search]] | It finds examples, and leaves the list at the left where it was |

Done without your yes:

| What | Where it came from |
|---|---|
| Code colors | [[02-core-walk\|A question]] |
| Blue border on a dark button's hover | [[02-core-walk\|A question]] |
| The name InputCode | [[02-core-walk\|My suggestion]] |
| The names Schedule, PaletteGenerator and Eyedropper | [[01-tools-walk\|My suggestions]] |

## The parts

### 1. Preview heights

**Goes to:** Plan 2.31. Three heights, and the part fills its box.

**Note:** Ours come in more than twenty heights, from 288 to 808. Five of the first previews end below the fold of a laptop.

> ok a few things I noticed from shadcn that we should take in consideration 1. I told you before, there isnt a fixed height, but maybe we shoudl have like 3-4 fixed height options depending on the preview? f.e. 4x3 1:1 3x4 4x5 3x5? just to say something?

### 2. Charts

**Goes to:** Plan 2.38. A Chart page whose card fills the preview.

> I see no charts yet, [Image #377] this is a nice layout, its also fully using the preview, somethign you are hesitant to do.

![[_assets/third-walk/377-shadcn-chart.png|480]]

### 3. SegmentedField

**Goes to:** Plan 2.29. It gets its name back.

**Note:** Nothing was wrong with it. The new name was my own suggestion and you never said yes to it.

> [Image #378] input code? why did you change the names? Im seeing way too much random changed?? is this on purpose? or didnt you manage your agents? what was wrong with segmentedfield?

![[_assets/third-walk/378-input-code.png|480]]

### 4. CodeBlock

**Goes to:** Plan 2.29. Its own page again.

> like wheres the codeblock?? why is the only place I see it under rich text?! thats rediculous?

### 5. Hover and click

**Goes to:** Plan 2.30. One rule for every state.

**Note:** You guessed right. The old one fades out for 200 ms while the next fades in, so two are lit at once; and on has the same fill as hover.

> Toggle Group and more have very gnarly hover states, they are offset somehow, and its making it glitch, I guess its somhow the timer vs. the retrigger time? I also cant click and see I have clicked until I have moved mouse off component, so its missing a clicked state, you can how scadcn does this.

### 6. Code colors

**Goes to:** Plan 2.29. Back to the colors it had.

> I also dont like the code color change, I didnt approve this, I simply asked about the control. so please change the color and try t adreess what I say. not try to read mind.

### 7. Toggle

**Goes to:** Plan 2.30. The icon fills when it is on, and only the background changes.

**Note:** In shadcn only the background changes.

> [Image #379] missed oppertunity to fill the icon on toggle. and why is toggle on both highlighting bg and text+icon opacity? isnt it either or? again reference shadcn. its solved.

![[_assets/third-walk/379-toggle-on.png|480]]

### 8. Textarea and the blue border

**Goes to:** Plan 2.29 and 2.37. The blue goes. It grows as you type and pulls both ways.

**Note:** The blue is the hover of every dark button. I put it there after "why not accent? blue?" on Card, which was a question.

> Text area can only move down? thats weird? [Image #380] - why did you add blue accent focus now here? [Image #381] so stupid...

![[_assets/third-walk/380-textarea.png|480]]
![[_assets/third-walk/381-view-code-blue.png|480]]

### 9. LinkPreview

**Goes to:** Plan 2.37. Small and horizontal, inside the preview.

> ok [Image #383] way too big, and also both stacked, wheres the normal fucking horizotnal?

![[_assets/third-walk/383-link-preview.png|480]]

### 10. Kbd

**Goes to:** Plan 2.37. One gap, even caps.

> [Image #384] messsy why are there 2 diferent gaps, [Image #385] shadcn [Image #386] have you stopped doing what I said and check shadcn and see how they solve it before you try to do something you cant?

![[_assets/third-walk/384-kbd.png|480]]
![[_assets/third-walk/385-shadcn-kbd.png|480]]
![[_assets/third-walk/386-shadcn-kbd-group.png|480]]

### 11. Input

**Goes to:** Plan 2.31. One corner for everything 32 high.

**Note:** Yes, we are. Controls have 4, Textarea and search 8, cards 12, Kbd 2.

> [Image #387] input with labels in shadcn using nice sizes and ink roles ,vs. [Image #388] what the fuck is this, its so bulky and unprofessional. 4px corner, while search has 8px. -- are we opperating without corner rules?

![[_assets/third-walk/387-shadcn-input.png|480]]
![[_assets/third-walk/388-input.png|480]]

### 12. IconLoader

**Goes to:** Plan 2.37. One thing in the first preview. IconPlate leaves the site.

> [Image #389] what the fuck is this? why are there 3 different things in the preview?
>
> [Image #390] what the fuck is this?

![[_assets/third-walk/389-icon-loader-first.png|480]]
![[_assets/third-walk/390-icon-plate.png|480]]

### 13. IconFrame

**Goes to:** Plan 2.28. An example on the icon page.

> then iconframe? [Image #391] like are we going backwards??

![[_assets/third-walk/391-icon-frame.png|480]]

### 14. Alert

**Goes to:** Plan 2.37. A close button.

> [Image #392] shouldnt alert banners have a x to close?

![[_assets/third-walk/392-alert.png|480]]

### 15. Menu, and what search picks

**Goes to:** Plan 2.28, 2.37 and 2.38. Menu opens with the full dropdown menu. The list at the left scrolls to the page you picked.

**Note:** We do, it is called Menu. The row is lit today, but the list stays where it was.

> [Image #393] dont we have dropdown menu component? when I search and select it should automatically highlight and bring its location in left rail to view.

![[_assets/third-walk/393-shadcn-dropdown-menu.png|480]]

### 16. Text you can select

**Goes to:** Plan 2.30. Labels on controls are not selectable.

> [Image #394] can we disable some text selects? it now helpful?

![[_assets/third-walk/394-menu-bar-selected-text.png|480]]

### 17. NativeSelect

**Goes to:** Plan 2.28. An example at the end of Menu.

> [Image #395] this can just go somewhere in menu below [Image #396] doesnt need a fuckgin component to show what a browser does.

![[_assets/third-walk/395-native-select.png|480]]
![[_assets/third-walk/396-menu.png|480]]

### 18. Media

**Goes to:** Plan 2.31 and 2.37. It fits the preview, the icons are one size, and the video is one that plays.

**Note:** The file is an 8 second clip that loads. I have not pressed play on it.

> [Image #397] I dont like when I have to scroll below the fold to see whats going on
> [Image #398] double arrows on the right are too big. thers not even a real video to play?

![[_assets/third-walk/397-media.png|480]]
![[_assets/third-walk/398-playback-bar.png|480]]

### 19. Hover again

**Goes to:** Plan 2.30.

**Note:** Read frame by frame. Item fades 150 ms, buttons 200 ms, Tree and the menu bar not at all: three speeds, and Open inside Item has no hover fill.

> again the hover states are not good, they are glitchy you have to record f.e. [Image #399] mouse in mouse out, its milliseconds glitch in changes in states.

![[_assets/third-walk/399-item.png|480]]

### 20. Slider

**Goes to:** Plan 2.32. An atom with no container, every kind redrawn.

**Note:** The gap is 2. The box in the box is one rule that paints every word inside a slider.

> why is a slider a molecule? I throught it was an atom? [Image #400] the top one is fucking discusting, why does the slider need a container? and why is the gap so small, either do a gap or dont, dont half it. I dont know class="kol-labeled-control-cell flex-1 min-w-0" I cant see what the gap is? but I guess its like 2 or 4 px? stupid.
>
> [Image #401] this is even more insane, like wtf is happening here? or here [Image #402] ahaha lord fuck!
>
> nothign is aligned? [Image #403] [Image #404] stupid containers

![[_assets/third-walk/400-slider-value.png|480]]
![[_assets/third-walk/401-slider-steps.png|480]]
![[_assets/third-walk/402-slider-two-ends.png|480]]
![[_assets/third-walk/403-slider-vertical.png|480]]
![[_assets/third-walk/404-slider-disabled.png|480]]

### 21. Labels

**Goes to:** Plan 2.31. One label size and one description size.

**Note:** No. The first previews use 10, 11, 12, 13, 14 and 16, some in capitals.

> [Image #405] are there any rules on texts and lables? this is all over the place?!?!

![[_assets/third-walk/405-slider-panel-label.png|480]]

### 22. Stepper

**Goes to:** Plan 2.37. The cursor stays while you step. The unit stands beside the number.

> [Image #406] the blinker can be on while you step up and down, then if you click away then it can defocus? thats what I asked for.
>
> [Image #407] what is this?

![[_assets/third-walk/406-stepper.png|480]]
![[_assets/third-walk/407-stepper-unit.png|480]]

### 23. Tooltip

**Goes to:** Plan 2.37. On a button, beside what you point at.

> [Image #408] HOVER IS WAYYY OFF and why doesnt pointer change to indivate something 'hover'

![[_assets/third-walk/408-tooltip.png|480]]

### 24. Tree

**Goes to:** Plan 2.37. The lit row stands in from the edges with round corners.

**Note:** In shadcn each row is a small button with round corners.

> [Image #409] weird focus entire row - end to end. [Image #410] folders [Image #411] just feel like this is not following any logic? what does shadcn do?

![[_assets/third-walk/409-tree-row.png|480]]
![[_assets/third-walk/410-finder-list.png|480]]
![[_assets/third-walk/411-layers-list.png|480]]

### 25. AlertDialog

**Goes to:** Plan 2.33. A press outside closes it.

**Note:** shadcn keeps theirs open. Yours wins.

> I cant click away out of AlertDialog? I dont like that, you shoudl most time be able to click away to exit dialogs.

### 26. DatePicker

**Goes to:** Plan 2.33. It stays open, with rounder days and a gap between them.

**Note:** shadcn stays open, with days 28 by 28 and corners of 10. Ours are 32 and touch.

> date picker has same hover issue, AND you pick a date and it just closes you out?! [Image #412] [Image #413] this seems also way to close together, wherreare the gaps? even just round more? again what does shadcn do?

![[_assets/third-walk/412-date-picker-hover.png|480]]
![[_assets/third-walk/413-date-picker-open.png|480]]

### 27. Windows

**Goes to:** Plan 2.33. Centred in the screen, the field as wide as the window, a soft selection color.

> weird dialog for modalshell [Image #414] things that open, open all over , not where you click, I dont like that [Image #415] -- dont like this [Image #416] look at chrome selected adress bar [Image #417] [Image #418]

![[_assets/third-walk/414-modal-rename.png|480]]
![[_assets/third-walk/415-modal-inspector.png|480]]
![[_assets/third-walk/416-modal-prompt.png|480]]
![[_assets/third-walk/417-chrome-address.png|480]]
![[_assets/third-walk/418-chrome-selection.png|480]]

### 28. Rail

**Goes to:** Plan 2.34. Redrawn after the shadcn drawer, with background blur.

> [Image #419] HATE the rail. Show me instead [Image #420] this with background blur? its a drawer/rail shadcn.

![[_assets/third-walk/419-rail.png|480]]
![[_assets/third-walk/420-shadcn-drawer.png|480]]

### 29. Table

**Goes to:** Plan 2.35. Data table and table after shadcn, one padding.

> [Image #421] Data-table and table [Image #422] - super smooth, but why do you just do whatever ? [Image #423] you dont even maintain padding!? its fucking so stupd...

![[_assets/third-walk/421-shadcn-data-table.png|480]]
![[_assets/third-walk/422-shadcn-table.png|480]]
![[_assets/third-walk/423-table.png|480]]

### 30. SortControls

**Goes to:** Plan 2.35. An arrow on every label, from the icon set, at the size of the others.

> [Image #424] why does only arrow appear next to one text at a time? and this isnt even a fucking icon loader [Image #425] wrong size even !! FML!!

![[_assets/third-walk/424-sort-controls.png|480]]
![[_assets/third-walk/425-sort-arrow.png|480]]

### 31. Menu width

**Goes to:** Plan 2.33. One rule for width and side.

**Note:** No. Menus are 160, 179, 196 or 200, some from the left and some from the right. A Dropdown is 16 narrower than its button.

> [Image #426] is there any rule on menu width? [Image #427]? seeems just random?

![[_assets/third-walk/426-split-menu.png|480]]
![[_assets/third-walk/427-export-menu.png|480]]

### 32. Split icon button

**Goes to:** Plan 2.37. It holds the tool you picked, and each half lights by itself.

> [Image #428] no this is split ICON button that HOLDS SELECTIONnother wise it would be [Image #429] [Image #430]

![[_assets/third-walk/428-split-icon.png|480]]
![[_assets/third-walk/429-figma-dock.png|480]]
![[_assets/third-walk/430-figma-dock-hover.png|480]]

### 33. ControlsCard

**Goes to:** Plan 2.31. Card, field and preview get three tones you can tell apart.

> [Image #431] what is chosing surfaces??? its morphing together.

![[_assets/third-walk/431-controls-card.png|480]]

### 34. PopoverPanel

**Goes to:** Plan 2.33 and 2.36.

> [Image #432] everything is so random now.. .fucking A and we were doing so good before... damn it dude..
>
> I cant review because you xhanged everything.

![[_assets/third-walk/432-popover-panel.png|480]]

### 35. The earlier notes

**Goes to:** Below.

> you have all my previous notes, why didnt you walk them on the showcase to make sure they were done? you have now what 5 rounds of review from me???

### 36. How many components

**Goes to:** Plan 2.28. Not a hard limit: one job, one component. The list of what joins or goes out stays open.

**Note:** Their component list links to 67 pages; the word counter counts "Alert Dialog" as two. The popover card is in kol-component ten times under ten names.

> we are not making another showcase with 600-700 components. we DONT want to have more components f.e. then shadcn. so whatever their count is, that should be our ceiling. AND we have to be critical on what we put in . f.e. nr what popover button is this [Image #433]? in one shape or form it exist muliple times with different names.
>
> on shadcn: i copy pasted in word couter that  says 83 words, + another 30 is 113 components = obviously many things fold together, but thats the point.

> we dont have to have a hard ceiling, its more about the principle, like you say in popover button, 10 times same function is rediculous.

![[_assets/third-walk/433-popover-again.png|480]]

### 37. One size

**Goes to:** Plan 2.31. The base is 32. Compact, 24, is a set of its own for rails and settings.

**Note:** I read it as the size of the parts. In our examples 210 are set to medium, 35 small, 19 large, 6 extra small and 4 to 28.

> We also have to maintain ONE breakpoint size on shocase, it doesnt make any sense to do one large one medium and 4 smalls and then 10 large and 5 random sizes. we have to be consistent.

> one size, 32 is agreed for most things. BUT when we get to settings comps for fxr and rails, then that rule doesnt hold. you get that ofc? compact ui is a seperate thing. f.e. fxr uses mainly small buttons. but showcase is a website so our BASE level is around 32px for buttons, if that give use a ground to stand on.

### 38. Slowly and well

**Goes to:** Plan 2.39. A few parts at a time.

> it much easier to maintain a beautiful system if its done incrementally and well. like we started, but now everything is a mess again.

### 39. Do we need this

**Goes to:** Plan 2.28. A law for every part, and AspectRatio on the list of what might go out.

> whats aspectratio?, this ? [Image #434] ok media, but it might go out.
> One thing to keep in mind at all time is, 'do we need this, what does this solve'
>
> and we dont have to decide, just keep adding to that list.

![[_assets/third-walk/434-aspect-ratio.png|480]]
