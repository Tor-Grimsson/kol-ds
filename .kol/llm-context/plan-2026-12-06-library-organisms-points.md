# The user's review of the library's Organisms page, verbatim (2026-12-06)

Page: ❖ library--kol-ds-ui, Organisms `1103:28124`. His words as written; `[image]` marks where he attached a picture (the pictures are in this session's images 14 to 60).

---

lastly I have questions about figma library content, we have still so much from website that I thought we didnt have in the code ? like: `1104:144308`

metric `1104:144317` has shortcuts overlay and settings panel , doesnt have search modal , which I would have though was related to shortcuts overlay?? then has labelled controls section , but this seems off [image: LabeledControl row, "PREVIEW RESOLUTION" with "Newest first" wrapped one letter per line]

`1104:144318` labs and walkthrough? why is this so specific? isnt it just some N number of slides overlay with arrows, a sort of carousel? [image: WalkthroughPanel] it also has wrong text without line height [image: body text lines overlapping]

`1104:144319` Decs and media has CanvasStudio which has a whole ass variant to show fps? why isnt it just a toggle prop? and the fps isnt even a component, its not even grouped in the div [image: CanvasStudio fps=true with loose `fps`, `60`, `box` layers]

then AppHub/header-actions what is this? why does it get a componet, its just a fucking icon? [image]

MediaLibrary below that [image] ? [image] I guess this should go to media page? but also like wtf. [image: tool row] its so badly done. it nests MediaTile which doesnt scale image correct [image] I dont even understand the structure [image: MediaTile layers RowMenuButton, name, clip > image, box] [image] theres even a seperate layer for border? [image: box with fg/04 fill and border stroke] so stupid.

Hardly any content frames fill parent [image] AND GrowthLineStage doesnt need a representation in figma, at least not like this. it would make more sense to make a component 'Loader' with variants that represents our loaders.

media viewer `2932:11595` is incorrect, dont know what happened to it [image] it looks like this in the media app [image: media.kolkrabbi.io viewer, header with name and meta, copy, download, close, the player bar] just saying? or is media viewer something else?

what is specimenfontface? `2173:11417` isnt fontface a font import in css? how is it a component?

layer stack and layer stack row? whats the difference? is layers stack/row a layer item? and layers stack the panel? weird naming, I would never use slash, because slash in figma affects how it shows in figma files and how you search for it. ANYWAY neither has kolbox or anything fxr uses. and if layer item is nested in layer panel, how are thy eboth organisms? youd think layer item were molecule? tool palette also [image: ToolPalette/tool] also outdated , where is fxr editor kolbox versons? and if ToolPalette is the panel it has weird name , and again, they cant both be organsims? [image: ToolPalette] outdated look. I just dont see any single component that fxr uses, but I know it exists? becasuse you have been making them all day? where are they?

timeline doc [image: TimelineDock] same thing?

[image: SectionHero variants, routePanel=true] how is this a hero? route panel true?

`1365:13455` section cards? these are from website? Im pretty sure no one else uses them?

`1365:13487` same section cta is website

`1365:13519` same

`1365:13551` is this work right? on website?

`1365:13583` site hero 'Used by: layouts, site-hub · outside: none' but those are now in kol-branding? also weird one view almost looks like mobile?

`1808:46222` section faq? im all for faqs being available BUT this component doesnt even nest a FAQ list component [image: SectionFaq > content-column > SectionText, Accordion] it just straight up makes it a secion making it impossible to multi use, and the texts are wrong.

then in shell `1104:144306` you have workshop nav `1365:11943` why is it called shell? Ithough shell was invisible structural layout type component? that other things live in?

`1365:12905` page hero? werid to have 2 seperate heros?

`1365:13359` menu bar with weird fully round pill [image: MenuBar capsule=true]

then again workshop layout componetns are called f.e. ShellNavColumn `1335:5127` and instance is just inserted below [image: the workshop Docs page as an instance] when that instance represents workshop and should live in its own page called SHOWCASE or whatever, andd definitely has more then one view, we use showcase the MOST its weird that we dont have almost any drawn frames or nothing. I made fe. kol website draw the website in figma, it makes sense to have frames laid out. no?

then `1716:55663` markdown-page/document/<style> isnt this kol-branding noqw? [image: Voyager brand chapters] seems brand related?

then section document `1104:144305` representing the layout markdown system used in kol-atlas. But I think the layout actually lives in kol-branding now? here the style 'theme' or whatever is called research? right? then in the same section all of a sudden you get `1365:11773` stackhero? thats website? its also just terribly wrong looking [image: StackHero] - same with ArticleHeader

then weridly you get [image: TimelineRail] TimelineRail seperate from the other timeline??

then a section table has table [image] still has float label AND why 4 variants? [image] its almost the same looking? BESDIES the fact, I know it has more variants not represented?

`1365:11033` table row? also super messy [image: TableRow head/body x default/simple/float x compact]

TableCell, now again atomic principles and our convention dont allow this to be represented in this way, tablecell would be an atom right? and row molecule and table an orgnais?? how is the code?

aNOTHER settings frame `1365:11214` weird that its not with the other settigns??

content filters `1365:11380` messy [image: ContentFilters] and why 4 variants? dont we just need 2 and other things would be MAXIUM props?

color picker popover [image: ColorPickerPopover] seperate form another color picker in file for some reason.

then a section called content? has sticky nav? `1365:10748` but sticky nav is website!

below that PortableTextRenderer Used by: none · outside: none is this >> componetn container using slots [image: PortableTextRenderer > blocks slot > markdown-page/heading, paragraph, list, CodeBlock, quote] then 3 instances below -research -article and -site [image: Styles > variant=research > markdown-page/document] why is this on a components page as instances? and these also are not text renderes, these are layouts. variant=site f.e has a fucking hero. but itsn the point of the PortableTextRenderer that you can swithch? if it is layout then thats also fine, but why not then just make it a component set? so you can use it ? why just a instance? doesnt make sense?

`1365:10812` work toggle is def not organism. ! [image: WorkToggle Shelf/List] its also incorrect, missing icons and missing input active stage from search?

last on this page is `1104:144302` Rails + nav. which like other sections just completley igonres our atomic system and the conventions we've set. you cant just group and seperate by slash, thats not our system:

```
NavRail
NavRail/row
NavRail/icon
NavRail/item
NavRail/site-collapsed
NavRail/site-drawer
```

below that is `1365:10680` command overlay, which I though would be related to shortcuts? in any case it looks terrible [image] doesnt represent code. here even is shortcuts true so its jsut straight up duplicate? [image]

then somethign command overlay footer should not be organism ? and CommandOverlayGroup and CommandGroup same thing , they cant all be organisms?? and are they eeven all needed?

lol CommandOverlayRow, its never ending

ahh 3rd settings just on this page HubSettingsRail `1365:10716` thats not normal

rail header `1487:13752` ?? [image] what is this? how is it rail header? ahh so 2 of 3 items in content is instances or just random text item [image] and 3 variants [image] dunno? [image]

RailTabs def not organism and this is same issu e as we talka bout earlier [image: RailTabs > ButtonGroup > seg-cell] button group is a different thing. [image] rail hint is just a text? and then:

```
RailActions
RailFoot
RailNav
Rail
RightRail
RailSwitcher
```

funny to have rail and rail right, specially since they are in the same layout in workshowp, but god forbit calling it what it is. or shring component?? I mean and what is going on here [image: Rail, a page of patch, page, settings, bottom rails] why so many components for rails? [image: Rail variants patch/page/settings/bottom x phone x docked x right] here one is phone the other is not [image] but they look the same??

I mean I would do it so that rail-vertical and rail-horizontal are the containers in the component set RAILS with 4 components.

Then you should slot in content from what it represetns and make a component from that. then you have rail componetn set with variants for any ui that uses rail f.e. workshop (with nested prop toggle left and right) , rail-studio, fxr editor rails, etc. etc.

same system I would use for navigation header and footer?

(loose instanece in rail frame [image])

that is everything in organism `1103:28124` you have to go through this , I spent alot of time writing this down. you have to log what i wrote
