---
title: The Core walk
type: reference
status: draft
created: 2026-12-16
updated: 2026-12-16
description: His walk of the Core parts
aliases:
  - core-walk
tags:
  - domain/showcase
  - domain/components
related:
  - "[[INDEX|The new showcase]]"
  - "[[01-tools-walk|The Tools walk]]"
  - "[[03-third-walk|The third walk]]"
  - "[[../../documentation/03-components/00-taxonomy|Component taxonomy]]"
---

# The Core walk

His walk through the atoms and molecules on 2026-12-16, after [[01-tools-walk|the Tools walk]]. His words are quoted whole, with his pictures under them. Above each quote is what happens to the part. Nothing here is built.

## Destinations

| Goes to | Page | Parts |
|---|---|---|
| **Core** | Own page, under atoms, molecules or organisms | Carousel, Card, ContextMenu, DocsToc, EmptyState, Item, Menu, MenuBar, MenuDatePicker, Tree, TreeRow, Tooltip, Toast, TabsRow, Stepper, IconLoader, IconFrame, Button, Badge, Breadcrumb, The folder and file count |
| **Files** | One page, a group, new | Files |
| **Button group** | One page, beside Button | ButtonSplit, ButtonGroup |
| **Input** | One page for every field, one for the code field | SegmentedField, Input and SearchInput |
| **Rich text** | One page, new | CodeBlock, Code colors, Figure |
| **Link** | One page | LinkPreview |
| **Media** | One page | MediaPlayer |
| **No page** | Shown on another part's page | LabeledControl, SpecList, The vertical tabs, Slot |

## Repeats

| Seen on | Cause | Parts |
|---|---|---|
| A cream hover | One color name mixed into every white button's hover | Card, EmptyState |
| A ring after a click | Seven files draw their ring as a shadow, past the rule that hides it | TreeRow |
| A border while typing | One setting on every field | Stepper, Input and SearchInput |
| Colors of the old theme | Red, green, amber and blue for states never got kolbox values | Menu, Badge |
| A small part in a large box | The example is small, the box is not | Carousel, CodeBlock, ContextMenu, Toast |

## The parts

### 1. Carousel

**Goes to:** Core. One large slide with a round arrow on each side. A preview is as tall as its part needs.

**Note:** Our preview box has the same smallest height as shadcn's and already grows; most of our parts are just too small in it. Carousel stands under Molecules, not Atoms.

> extra notes, there is not a set height to the cards, so we dont have to always se the same height. f.e. this is their much better carousel [Image #286] with a much nicer layout and size [Image #287] vs ours [Image #288] and btw FYI carousel is NOT an atom. nor is a button group or a button split.

![[_assets/core-walk/286-shadcn-carousel.png|480]]
![[_assets/core-walk/287-shadcn-carousel-box.png|480]]
![[_assets/core-walk/288-our-carousel.png|480]]

### 2. ButtonSplit

**Goes to:** Button group. Every split button is drawn as Copy Page is: the same size, chevron and gap between the halves.

**Note:** Both are the same component. Copy Page is 28 high, the one in the preview is 32 with a larger chevron and a visible line.

> also not sure why you are showinga broken incorrect split button, when copy page is nicely tuned already [Image #289] -- ahh im in molecules, sorry sorry. well point stands.

![[_assets/core-walk/289-split-button.png|480]]

### 3. Card

**Goes to:** Core. The hover is fixed at its source. Edit becomes a button with no fill that shows an icon on hover.

**Note:** The cream is a real mistake: the hover mixes in `--kol-surface-inverse`, which is cream in kolbox. It hits every white button, EmptyState too. I read "why not accent" as the border on Save for later: the grey line goes and the accent takes its place.

> [Image #290] Card has broken buttons hover states?  [Image #291] euuhh cream? [Image #292] not loving this one? why not accent? blue? [Image #293] also dont know why but im really missing, a button without a container, maybe edit would reveal icon on hover? something ?

![[_assets/core-walk/290-card.png|480]]
![[_assets/core-walk/291-card-hover-cream.png|480]]
![[_assets/core-walk/292-card-hover-border.png|480]]
![[_assets/core-walk/293-card-edit.png|480]]

### 4. CodeBlock

**Goes to:** Rich text. The preview is the code block itself, with no box inside the box. One example per language: jsx, bash, zsh, js, ts, python, c++, go, rust, markdown, a file tree and a dashboard drawn in text.

**Note:** The colorer knows all of those but zsh, which is drawn as bash. The copy snippet is its own example.

> [Image #294] this isnt a code block, this is a snippet copy. [Image #295] this is a code block with the numbered lines, horizontal scroll.. ahh I see here [Image #296] ok nm. I feel like space could be used better. and if im honest, why put anything in the preview? why not just put a codeblock there instead? also it would be cool to demo jsx, bash, zsh, js, ts, python, c++, go, rust, etc. markdown, trees dashbaords. .. because codeblocks are super versitile?

![[_assets/core-walk/294-codeblock.png|480]]
![[_assets/core-walk/295-codeblock-numbers.png|480]]
![[_assets/core-walk/296-codeblock-json.png|480]]

### 5. Code colors

**Goes to:** Rich text. Code takes your terminal's colors.

**Note:** Kolbox already has them: its red, green, yellow, orange, purple and teal are the same values as your kitty theme. Only kitty's soft blue is missing. Today the code uses a ready-made theme called One Dark.

> AND I would like to use my kitty tmux colors [Image #297] for code color? and maybe test to see whats availies?

![[_assets/core-walk/297-terminal-colors.png|480]]

### 6. ContextMenu

**Goes to:** Core. The area you right-click fills the preview.

> [Image #298] werid to use so little part of preview?

![[_assets/core-walk/298-context-menu.png|480]]

### 7. DocsToc

**Goes to:** Core. The white scroll bar goes, the text gets its normal weight, and the ticker wheel becomes the first preview.

**Note:** The ticker wheel is there: it is the second example on that page, called Rail. The thin text is weight 100, from an old class it draws its list with.

> DocsToc [Image #299] remove [Image #300] this vertical scroll ... way to thin text [Image #301] .. and where is the scroll/ticker wheel from brand that also was kind of docstoc?

![[_assets/core-walk/299-docstoc.png|480]]
![[_assets/core-walk/300-docstoc-scrollbar.png|480]]
![[_assets/core-walk/301-docstoc-thin-text.png|480]]

### 8. EmptyState

**Goes to:** Core. Fixed together with Card.

**Note:** The same cream.

> [Image #302] again this bad hover, piss cream. in EmptyState

![[_assets/core-walk/302-empty-state-hover.png|480]]

### 9. Figure

**Goes to:** Rich text. No page of its own. It joins a Rich text page: text styles, inline code, code block, images, quote, lists, pull-out.

> [Image #303] i dont know about this, I would just group it with rich text set, meaning text styles, code inline, codeblock, images, quote, lists, pullout. etc. not by itself.

![[_assets/core-walk/303-figure.png|480]]

### 10. Item

**Goes to:** Core. The row gets its states: hover, press and something that opens.

**Note:** Item is shadcn's name for a row with a title, a text and an action. Nothing in our packages uses it yet. Only the second row is a link today, and it goes nowhere.

> [Image #304] ITEM? ok should there be no animation? states? here? nothing opens or does anythign?

![[_assets/core-walk/304-item.png|480]]

### 11. LabeledControl

**Goes to:** No page. No page of its own. It is shown where the controls are shown.

> [Image #305] do we need to show labelled control? why not just show it when showing the controls, then we show also wahts being imported in the code [Image #306]

![[_assets/core-walk/305-labeled-control.png|480]]
![[_assets/core-walk/306-labeled-control-import.png|480]]

### 12. LinkPreview

**Goes to:** Link. One page with Link. The first preview shows a thumbnail.

**Note:** Link is still in the code and has no page. The card already takes a picture; my example left it out. Pulling a site's own share image needs a server, so the card is handed the picture, pulled or uploaded.

> [Image #307] link preview its ok, maybe group with the other link? or you took it out already? ok so the only thing missing is the thumbnails, that was the original point of thsi component, to view image either pulled from webiste OG or uploaded by me/user.

![[_assets/core-walk/307-link-preview.png|480]]

### 13. MediaPlayer

**Goes to:** Media. The bar is redrawn after QuickTime: tight, the timeline takes the width. One page with Quick Look.

**Note:** The timeline gets 29 of the bar's 480 pixels today; the rest is padding and gaps. Quick Look is in KOL as `QuickLookFrame` and `FileQuickLook`, and has no page.

> [Image #308] MediaPlayer, right. [Image #309] this is way to padded. wheras this [Image #310] is much better. stupid simple [Image #311] --- the timeline is pretty useless here [Image #312]

![[_assets/core-walk/308-media-player.png|480]]
![[_assets/core-walk/309-playback-bar.png|480]]
![[_assets/core-walk/310-quicktime.png|480]]
![[_assets/core-walk/311-quicktime-bar.png|480]]
![[_assets/core-walk/312-playback-bar-timeline.png|480]]

> also shouldnt this group with Quicklook?

### 14. Menu

**Goes to:** Core. The red gets lighter until it reads. Menu and Dropdown say what sets them apart.

**Note:** Right, two: Dropdown picks a value and shows it, Menu runs a command. The red has a contrast of 3.1 and small text needs 4.5; it is the old theme's red. Kolbox's own reaches 4.3, so it needs one step lighter still.

> [Image #313] I feel like this is the second menu dropdown? not like th other? hmmm ... also that red doesnt work, accessibillty contrast fails.

![[_assets/core-walk/313-menu.png|480]]

### 15. MenuBar

**Goes to:** Core. A second example: the same menus opened from the app's mark.

**Note:** The one in your picture is the writer in kol-folio.

> [Image #314] menubar I like this, but maybe it sholud also show that is comes from here sometimes as well [Image #315] ?

![[_assets/core-walk/314-menubar.png|480]]
![[_assets/core-walk/315-app-menu.png|480]]

### 16. MenuDatePicker

**Goes to:** Core. Named `DatePicker`, on one page with Calendar.

**Note:** Yes, it draws Calendar inside. See [[01-tools-walk|the Tools walk]].

> [Image #316] MenuDatePicker? nah Datepicker? yes. is Calendar used in DatePicker? I think it should group togheter.

![[_assets/core-walk/316-menu-date-picker.png|480]]

### 17. TreeRow

**Goes to:** Core. The ring shows only on Tab, everywhere. The List and Size examples go. It becomes the row inside Tree, see 37.

**Note:** Yes, folio, chess and the layer list use it. The ring is a real mistake: after a click, any key lights it, Shift for a screenshot included. Seven files draw their ring this way.

> [Image #317] focus ring SHOULD ONLY COME on TAB...
> [Image #318] TreeRow is this used in f.e. folio? media? Idont see how 'list' adds anything ? nor listing the sizes?

![[_assets/core-walk/317-tree-row-ring.png|480]]
![[_assets/core-walk/318-tree-row.png|480]]

### 18. Tooltip

**Goes to:** Core. The preview says to hover over the area.

> if we are demoing tooltip, then we should say 'hover over this area' so its not confusing people about the plus icon [Image #319]

![[_assets/core-walk/319-tooltip-plus.png|480]]

### 19. Toast

**Goes to:** Core. The toast rises inside the preview, which gets taller.

> I like the Toast [Image #320] but can we move it into the preview? we could make the preview taller?

![[_assets/core-walk/320-toast.png|480]]

### 20. TabsRow

**Goes to:** Core. Only the row stays: the line, the chips and the text. The document tabs go to Canvas. The column is not a tab and gets no page: it belongs to the window it stands in, see 33.

**Note:** Your idea of tabs for the variants is called off in Input.

> [Image #321] TabsRow here actually we could use the tabs, that shadcn uses for base ui react-aria etc. we'd just put Chips [Image #322] Text [Image #323]

![[_assets/core-walk/321-tabs-row.png|480]]
![[_assets/core-walk/322-tabs-chips.png|480]]
![[_assets/core-walk/323-tabs-text.png|480]]

> but this 'Vertical' [Image #324] and Tabs [Image #325] are fully not 'TabsRow' and should not be treated together. I would rather group Tabs [Image #326] with Canvas? or some sort of viewer? and Vertical is something else, maybe onboarding? where is it used?

![[_assets/core-walk/324-tabs-vertical.png|480]]
![[_assets/core-walk/325-tabs-document.png|480]]
![[_assets/core-walk/326-tabs-document-2.png|480]]

### 21. Stepper

**Goes to:** Core. No border when you type in it.

**Note:** One setting draws this border on every field, so it goes everywhere at once.

> [Image #327] I dont like the border on the stepper when you click on it [Image #328] blinking cursor is enough indicator.

![[_assets/core-walk/327-stepper.png|480]]
![[_assets/core-walk/328-stepper-border.png|480]]

### 22. SpecList

**Goes to:** No page. Replaced by a general one: rows with a slot at each end.

**Note:** Only the chess app uses it. I suggest Item takes this over, as a list of Items with lines between, and SpecList retires.

> [Image #329] not sure SpecList is component worthy, its just a textgroup and divider in a flexlayout? its part of Print detail? and im not sure anyone would need this, but it may neeed some generalised version of this, that has rows and slots? I could get behind that. but this doesnt do anythign for me as is.

![[_assets/core-walk/329-spec-list.png|480]]

### 23. SegmentedField

**Goes to:** Input. Becomes the code field: one character per box, all boxes the same size. With digits only, a separator, disabled, invalid, four digits and a form.

**Note:** I built it that way after "we dont need Input OTP, segmented group", and picked X, Y, W and H as the sample. Nothing uses it. X and Y are two Inputs side by side, as in fxr. I suggest the name `InputCode`.

> I dont agree with how youve used segmentedfield. [Image #330] these arent even  EVEN... why are we showing sizes ? [Image #331] [Image #332] I disagree with all of this.  and this [Image #333]

![[_assets/core-walk/330-segmented-field.png|480]]
![[_assets/core-walk/331-segmented-size.png|480]]
![[_assets/core-walk/332-segmented-unit.png|480]]
![[_assets/core-walk/333-segmented-date.png|480]]

> why was this done like this? because we use [Image #334] these kind of inputs. not chained together. The only reason for segmentedfield is like OTP or if you email code for 2factor authentication or whatever like shadcn show here [Image #335]

![[_assets/core-walk/334-fxr-fields.png|480]]
![[_assets/core-walk/335-shadcn-otp.png|480]]

> [Image #340] digits only input [Image #341] sepearator [Image #342] disabled [Image #343] controlled [Image #344] invalid [Image #345] four digits even form [Image #346]

![[_assets/core-walk/340-otp-digits.png|480]]
![[_assets/core-walk/341-otp-separator.png|480]]
![[_assets/core-walk/342-otp-disabled.png|480]]
![[_assets/core-walk/343-otp-controlled.png|480]]
![[_assets/core-walk/344-otp-invalid.png|480]]
![[_assets/core-walk/345-otp-four-digits.png|480]]
![[_assets/core-walk/346-otp-form.png|480]]

### 24. Input and SearchInput

**Goes to:** Input. No border while you type. Input's page shows every kind, one under the other: fxr's letter and icon fields, an input group, a form.

**Note:** The examples below each other stand in place of the tabs idea in TabsRow.

> I dont like the border active state, I think the blinking cursor is enough, we dont need the border too... [Image #336] and I think Input [Image #337] and other types on input like in fxr [Image #338] input group [Image #339]  omg I forget to scroll down, there are so many examples [Image #347]

![[_assets/core-walk/336-search-input.png|480]]
![[_assets/core-walk/337-input.png|480]]
![[_assets/core-walk/338-fxr-field-lit.png|480]]
![[_assets/core-walk/339-shadcn-input-group.png|480]]
![[_assets/core-walk/347-shadcn-input-form.png|480]]

> scratch my idea of using tabs for variants, we do it like this instead. ofc.

### 25. IconLoader

**Goes to:** Core. The first example is icons in use, not sizes. The filled star is yellow.

**Note:** The color exists: `--kol-status-starred`.

> [Image #348] I dont think size is what we need to show here?
> [Image #349] this should use starred-yellow?
> ok I guess shadcn has sizing, [Image #350]

![[_assets/core-walk/348-icon-sizes.png|480]]
![[_assets/core-walk/349-icon-star.png|480]]
![[_assets/core-walk/350-shadcn-button-sizes.png|480]]

### 26. ButtonGroup

**Goes to:** Button group. Two pages: Button, and Button group with the split button in it. Button's page ends with a group that links over.

> heres a button group in button [Image #351] and then it gets its own group? [Image #352]

![[_assets/core-walk/351-shadcn-button-group-in-button.png|480]]
![[_assets/core-walk/352-shadcn-button-group.png|480]]

> AHA Shadcn put split buttons in button group, so that makes sense, just 2 button pages, 1. button 2. any grouping of said button

### 27. IconFrame

**Goes to:** Core. Plain colors, and folders are solid.

**Note:** They are kolbox's blue and purple; its purple looks pink. `folder-solid` is in the icon set.

> [Image #353] what are these colors?
> and for folders I think solid is much better then outline. like here [Image #354] its much more balanced then cutout [Image #355]

![[_assets/core-walk/353-icon-frame.png|480]]
![[_assets/core-walk/354-figma-folders.png|480]]
![[_assets/core-walk/355-outline-folder.png|480]]

### 28. Button

**Goes to:** Core. One icon size in a row. The icon's side loses 2. A spinner example.

**Note:** An icon alone is drawn at 20, beside text at 16; I suggest 16 for both, and 20 only where icon buttons stand by themselves. Our padding is 12 and 12; shadcn's is 8 on the icon's side and 10 on the other. I suggest 10 and 12.

> [Image #356] this has icon at 16 and 20, I feel like we should be using either or not both togehter.

![[_assets/core-walk/356-button-icon-sizes.png|480]]

> AHA! found it [Image #357] I was just looking for confimation. OUR button needs to add 2-4pr [Image #358] or take  2-4pl off.? because this feels uneven with the negative space aroudn the icon.

![[_assets/core-walk/357-shadcn-button-padding.png|480]]
![[_assets/core-walk/358-our-button-padding.png|480]]

> they put spinnner on the button [Image #359]

![[_assets/core-walk/359-shadcn-spinner.png|480]]

### 29. Badge

**Goes to:** Core. The first preview shows the plain, secondary, red and outline ones, named by role. Then icon, spinner, link and colors.

**Note:** It is for a state or a count: draft, failed, 3 new. Hashtags are Tag, its neighbour. The four colored ones use the old theme's colors, not kolbox's.

> [Image #360] not sure we need all this in the first view, Id be good with [Image #361] or actual use.. f.e. what is a badge used for? #hashtags? with icons? [Image #362] with spinner [Image #363] open external [Image #364] colors [Image #365]

![[_assets/core-walk/360-badge.png|480]]
![[_assets/core-walk/361-badge-three.png|480]]
![[_assets/core-walk/362-shadcn-badge-icon.png|480]]
![[_assets/core-walk/363-shadcn-badge-spinner.png|480]]
![[_assets/core-walk/364-shadcn-badge-link.png|480]]
![[_assets/core-walk/365-shadcn-badge-colors.png|480]]

> id just try to name roles instead [Image #366]

![[_assets/core-walk/366-shadcn-badge.png|480]]

### 30. Breadcrumb

**Goes to:** Core. 14 in the showcase, with a chevron and a folded middle as shadcn has.

**Note:** Yes, it is 10 today.

> breadcrumbs [Image #367] -> [Image #368] kinda small text? 10px?
> I think 14px is better at least for shocase?

![[_assets/core-walk/367-shadcn-breadcrumb.png|480]]
![[_assets/core-walk/368-breadcrumb.png|480]]

### 31. The folder and file count

**Goes to:** Core. On Breadcrumb's page: the two lines of text about where you are and what is there.

**Note:** It is in KOL, written straight into the media library, not a part of its own.

> I would maybe group with bread crumbs, the size calculator, [Image #369] from media? is that not in DS? as information labels or something? maybe they dont need it? or?

![[_assets/core-walk/369-media-size-line.png|480]]

### 32. Files

**Goes to:** Files, a new group. One page, with the columns, the rows and the grid as its three views. Every folder is solid. The rows are drawn with the row of Tree.

**Note:** All three views are in the media library today. The columns are a part of their own (`ColumnBrowser`), the rows are written inside the library, and the grid is `MediaTile` with the outline folder.

> treerow, ok but Im just thinking about file systems, layers, explorers? where do these horizontal column file structure [Image #370] or rows [Image #371] or grid [Image #372] (another example of where solid folder icon would be much better)

![[_assets/core-walk/370-file-columns.png|480]]
![[_assets/core-walk/371-file-rows.png|480]]
![[_assets/core-walk/372-file-grid.png|480]]

> files can go to treerow? or are we thinking to group them together as 'files'?

> ok but TreeRow is a Molecule, and so would layers be? or? but files would be a group? not atomic. ?

### 33. The vertical tabs

**Goes to:** No page. It is part of the window and leaves TabsRow.

**Note:** It is the list at the left in fxr's tool windows: the generators, motion and color modes. Each row is one section of the settings, with its current value under the name. `ModalDialog` draws the same list a second time by hand, so the two become one inside the window. It gets no name; a title with a text under it, anywhere else, is an Item.

![[_assets/core-walk/vertical-tabs-in-a-window.png|480]]

> aha, no I see, I think we just call it nothing? its just a part of this window? or do you see any scenario where someone would need a card with no special abilities or function other then a blue stroke + 2 text strings? but in the context of the window it serves a very important role?

> vertical tabs, right, I just dont see those as tabs either, so is a bad name right? tabs are window-switchers to me, hidden whole sheet in a tab or tabs.

> you wanna call Vertical tabs, StepNav? nooww me think not. I need to know ... I need to know what Vertical tabs is used for now?

### 34. Search

**Goes to:** The site. Every example title is a hit that opens the page at that example. A page is also found by its description, props, tags and old names.

**Note:** Only the page names are searched today.

> [Image #373] search doesnt work ..

![[_assets/core-walk/373-search-nothing-found.png|480]]

> search fix yes, keyword yes, I should be able to search vertical for fuckin gcomponent listed as vertical in the page, and get a hit, so search is miscalibrated.

### 35. Slot, and icons in a toggle

**Goes to:** No page for Slot. The icon toggle is one of the uses shown on IconLoader's page.

> I dont want slot in showcase, its utility.

> segmentedfield, yeah maybe but im saying different. and whats the harm if segmentedtoggle takes icon anyway? im not saying it needs to move or change or anythingm it could maybe just also have one spot in the iconloader? with the others? ahh its not important. just thinking outloud

### 36. The metadata

**Goes to:** The site. F on a component page shows its frontmatter. It gets real content: what the part is, its group, what it is drawn with, what draws it, which apps use it, related pages and old names.

**Note:** F works today, but every page carries the same one tag.

> also I need a shortcut to open frontmatter, to see metadata and internal tags, so we can make connection even if they are just living there?

### 37. Tree

**Goes to:** Core, under Molecules. One page, Tree, for files and for layers. It is given a list and draws the rows. The Layers group goes.

**Note:** A layer row already is a TreeRow with an eye, a lock, a rename and a drag. The row already is a button underneath, and will stand on the same bare base as Button (`ButtonBase`). The example repeats TreeRow because there is no tree to hold the rows; every caller writes them out. So: Tree is the whole, TreeRow its row, and a layer is what stands on a row in the layer list.

> ok nice, but TreeRow and Layers are pretty much the same thing from ui perspective? should they not just go together? its just afrigging row, with height and icon, usually as part of a larger system? just wondering? I mean if you think about it, its even just button? let me check... I mean shadcn [Image #374] lists import as button, so ? right? -- haha we dont we just use a bunch of divs... [Image #375] or why is treerow importing treerow? unless its not treerow, its 'foldertree' where tree row would be layer?

![[_assets/core-walk/374-shadcn-file-tree.png|480]]
![[_assets/core-walk/375-tree-row-code.png|480]]

> I dunno what makes most sense, this Tree Row lingo or layers, with the hope or fear of it confusing with layer in layer panel, which I think is also fine?

### 38. One base under everything you press

**Goes to:** The code, with no page. `ButtonBase` holds the press, hover, focus ring and disabled state, and an icon beside a text. Button, TreeRow, NavRow, the menu rows, OptionRow and the tabs are drawn on it, each with its own padding, alignment and color.

> but we dont want to use button for tree row?

> right makes sense, unless we had a base button 'skeleton' that button and any other text + icon would use?

> right agreed, I mean that would tighten things and counter drift ? its a good idea or?

## Last word

> Ok now I think im done, I didnt before fully see all the molecules /p add this to the docs md wikilinks and all so it doesnt get lost
