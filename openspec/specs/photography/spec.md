# photography Specification

## Purpose

Provides a build-time-validated photography catalog that generates photoshoot cards and static galleries from nested collections of photo and video media.

## Requirements

### Requirement: Photoshoot catalog data

The catalog SHALL represent each photoshoot with a name, event date, tags, collections, and a thumbnail reference. Each tag SHALL be one of "Portrait", "Music", "Event", or "Fashion". The tag array SHALL be allowed to be empty.

#### Scenario: Photoshoot with category tags

- **WHEN** a photoshoot has tags
- **THEN** each tag is one of "Portrait", "Music", "Event", or "Fashion" and the catalog passes build-time validation

#### Scenario: Photoshoot with nested collections

- **WHEN** a photoshoot contains multiple collections
- **THEN** the catalog retains the photoshoot metadata and collection structure

#### Scenario: Photoshoot without tags

- **WHEN** a photoshoot has an empty tag array
- **THEN** the catalog retains the photoshoot and passes build-time validation

### Requirement: Collection contents

Each collection SHALL contain a name, description, and ordered media items. Purchase links SHALL belong to the photoshoot rather than an individual collection.

#### Scenario: Collection with purchase link

- **WHEN** a collection includes a purchase link
- **THEN** the collection is invalid because purchase links are gallery-level

#### Scenario: Collection without purchase link

- **WHEN** a collection omits a purchase link
- **THEN** the collection remains valid without one

### Requirement: Media item data

Each media item SHALL identify whether it is a photo or video, provide an external HTTPS URL, and include required display pixel width and height. The originalWidth and originalHeight fields SHALL be optional and, when present, SHALL describe the source photo dimensions. Optional EXIF-like metadata SHALL support filename, capture datetime, camera body, lens, focal length, ISO, aperture, and shutter.

#### Scenario: Photo with metadata

- **WHEN** a photo includes capture metadata
- **THEN** the metadata is retained with the media URL and dimensions

#### Scenario: Photo display and original dimensions

- **WHEN** a photo's hosted asset is resized
- **THEN** width and height describe the hosted asset and originalWidth and originalHeight describe the source photo

#### Scenario: Photo without original dimensions

- **WHEN** a photo omits originalWidth and originalHeight
- **THEN** the media item remains valid with its required display dimensions

#### Scenario: Video without EXIF metadata

- **WHEN** a video omits EXIF-like fields
- **THEN** the media item remains valid with its kind, URL, and dimensions

### Requirement: Card thumbnails

Each photoshoot card SHALL use the media item identified by the thumbnail's collection and media indices and apply the focus target's x/y percentages as the thumbnail's CSS object position. The card thumbnail SHALL be rendered in a square figure clipped to the card bounds.

#### Scenario: Thumbnail focus target

- **WHEN** a photoshoot has a thumbnail focus target
- **THEN** the card thumbnail uses the selected media item and positions the image at those percentages

#### Scenario: Square clipped thumbnail

- **WHEN** a photoshoot card renders its thumbnail
- **THEN** the figure is square and the thumbnail is clipped to the card bounds

### Requirement: Photography card layout

The photography page SHALL display photoshoot cards in a responsive grid that fills the available page width. Each card SHALL use the "card with badge" style, with each photoshoot tag rendered as a badge along the bottom edge of the card body, below the title and event date. The card SHALL NOT render a separate "View gallery" button; activating the card SHALL navigate to its gallery. The card SHALL display the event date in "Month DD, YYYY" format (e.g. "May 18, 2025").

#### Scenario: Grid card layout

- **WHEN** the photography page renders photoshoot cards
- **THEN** the cards fill the available page width in a grid, use tag badges along the bottom edge of the card body, and contain no "View gallery" button

#### Scenario: Card event date format

- **WHEN** a photoshoot card renders its event date
- **THEN** the date is displayed as "Month DD, YYYY"

### Requirement: Gallery routes

Each photoshoot SHALL generate a static gallery at a route derived from its slugified name and event date in YYYY-MM-DD format. The gallery SHALL render the selected collection rather than all collections in their stored order.

#### Scenario: Gallery route and ordering

- **WHEN** a photoshoot named "TCD Showcase 2025 Photos" has event date "2025-05-18"
- **THEN** its gallery is generated at `/photography/tcd-showcase-2025-photos-2025-05-18/` and renders the selected collection with capture-date ordering

### Requirement: Build-time validation

Catalog data SHALL be validated at build time, and invalid data MUST fail the build. The generated static site SHALL NOT perform runtime validation.

#### Scenario: Invalid data fails build

- **WHEN** data violates the catalog schema
- **THEN** the build fails rather than silently accepting the data

#### Scenario: Static site runtime

- **WHEN** the generated site is served
- **THEN** no runtime validation is performed

### Requirement: Event category label

The photography navigation SHALL label the categories "Portrait", "Fashion", "Music", and "Event".

#### Scenario: Navbar category label

- **WHEN** the photography navbar is rendered
- **THEN** the categories are labeled "Portrait", "Fashion", "Music", and "Event"

### Requirement: Photography category filtering

The photography navigation SHALL provide Portrait, Fashion, Music, and Event category buttons, in that order. When a category button is activated, the photography page SHALL display only photoshoot cards whose tags include the corresponding category badge. The matching tag badge on each visible card SHALL use a filled badge style to indicate that it matched the active filter. Tag badges on cards SHALL be clickable and SHALL apply the same filter as the corresponding navbar category button without navigating to the gallery. While any filter is active, the photography navigation SHALL show an "All" option before the Portrait option, in both the full desktop view and the mobile menu view; activating "All" SHALL clear the filter and hide the "All" option.

#### Scenario: Filter photography cards by category

- **WHEN** a user selects the Portrait, Fashion, Music, or Event category button
- **THEN** only cards containing the corresponding tag badge remain visible and those badges are filled

#### Scenario: Filter by activating a card badge

- **WHEN** a user activates a tag badge on a card
- **THEN** the page applies the same filter as the corresponding navbar category button and does not navigate to the gallery

#### Scenario: Clear the filter with All

- **WHEN** a filter is active and the user selects "All"
- **THEN** all cards are displayed again and the "All" option is hidden

#### Scenario: All option visibility

- **WHEN** no filter is active
- **THEN** no "All" option is shown in the photography navigation

### Requirement: Photography theme switcher

The photography navigation SHALL include the existing home-page theme switcher and retain its theme-toggle behavior. In the full desktop view, the switcher SHALL be placed in the navbar-end immediately before the search input. In the mobile menu view, it SHALL be placed between the event category and the search input.

#### Scenario: Desktop theme switcher placement

- **WHEN** the photography navigation is rendered in full desktop view
- **THEN** the switcher appears in the navbar-end immediately before search

#### Scenario: Mobile theme switcher placement

- **WHEN** the photography navigation menu is rendered
- **THEN** the switcher appears between the event category and search

### Requirement: Photography filter URL parameter

The active photography category filter SHALL be represented by a `category` query parameter with value `portrait`, `fashion`, `music`, or `event`. When no category filter is active, the parameter SHALL be absent.

#### Scenario: Select a category filter

- **WHEN** a user activates a navbar category button or a card category badge
- **THEN** the page applies that category filter and the URL contains the corresponding `category` parameter

#### Scenario: Clear a category filter

- **WHEN** a user activates **All** or toggles off the active category
- **THEN** all cards are displayed and the `category` parameter is absent from the URL

### Requirement: Photography filter URL restoration

The photography page SHALL apply the category filter represented by the URL when the page loads or browser history navigation occurs. A missing or unknown `category` value SHALL leave all cards unfiltered.

#### Scenario: Open a filtered URL

- **WHEN** a user opens a photography URL containing a valid `category` parameter
- **THEN** only cards with the corresponding category badge remain visible and the matching badges use the filled style

#### Scenario: Navigate browser history

- **WHEN** a user moves backward or forward through photography filter history
- **THEN** the cards, navbar selection, and **All** option reflect the filter represented by the URL

#### Scenario: Open URL with unknown category

- **WHEN** a user opens a photography URL with an unknown `category` value
- **THEN** all cards remain visible and no category filter is active

### Requirement: Gallery purchase action

The gallery navbar SHALL provide one purchase action for the whole photoshoot. When the photoshoot has a purchase link, the action SHALL link to that URL. When it does not, the action SHALL provide a request-download mail action with a prefilled subject naming the gallery.

#### Scenario: Purchase link present

- **WHEN** a photoshoot has a purchase link
- **THEN** the navbar purchase action links to that URL

#### Scenario: Purchase link absent

- **WHEN** a photoshoot has no purchase link
- **THEN** the navbar shows a request-download action with a prefilled mail subject naming the gallery

### Requirement: Gallery navigation

The gallery navbar SHALL show the gallery name, the existing theme switcher, the purchase action, and a circular avatar linking to the main photography page. The avatar SHALL be the site owner's photo, centered in the circle. Collection navigation SHALL be available in the center menu on large screens and in a dropdown menu on small screens, and SHALL be omitted entirely when the gallery has only one collection.

#### Scenario: Desktop gallery navbar

- **WHEN** a multi-collection gallery is rendered on a large screen
- **THEN** the gallery name, collection buttons, theme switcher, purchase action, and avatar are visible

#### Scenario: Mobile gallery navbar

- **WHEN** a multi-collection gallery is rendered on a small screen
- **THEN** collection buttons are available in the dropdown menu

#### Scenario: Avatar navigation

- **WHEN** the gallery avatar is activated
- **THEN** the user is navigated to the main photography page

#### Scenario: Single-collection gallery navbar

- **WHEN** a gallery has only one collection
- **THEN** no collection buttons or dropdown menu are shown

### Requirement: Gallery collection selection

The gallery SHALL display one collection at a time. The selected collection SHALL be represented by a `collection` query parameter containing its zero-based index. Activating a collection button SHALL select that collection without reloading the page. A missing or out-of-range selection SHALL select the first collection.

#### Scenario: Open gallery without selection

- **WHEN** the gallery URL has no collection parameter
- **THEN** the first collection is displayed

#### Scenario: Select a collection

- **WHEN** a user activates a collection button
- **THEN** the selected collection is displayed and the URL contains its collection index

#### Scenario: Open URL with unknown collection

- **WHEN** the gallery URL contains an out-of-range collection index
- **THEN** the first collection is displayed

### Requirement: Gallery collection neighbors

The bottom of the gallery SHALL provide previous and next collection controls only when the corresponding collection exists. Each control SHALL be a daisyUI button-with-icon: the collection's name as the button text, with a chevron SVG icon (left chevron for previous, right chevron for next) placed beside the name. The "Previous collection:" / "Next collection:" prefixes and full-arrow icons SHALL NOT be used.

#### Scenario: Previous collection exists

- **WHEN** the selected collection has a predecessor
- **THEN** the previous collection control is shown with that collection's name and a left chevron icon

#### Scenario: Next collection exists

- **WHEN** the selected collection has a successor
- **THEN** the next collection control is shown with that collection's name and a right chevron icon

#### Scenario: First or last collection

- **WHEN** the first collection is selected
- **THEN** the previous collection control is hidden
- **AND** when the last collection is selected, the next collection control is hidden

### Requirement: Gallery media ordering

Within each collection, photos and videos SHALL be ordered together by capture datetime ascending. Media without a capture datetime SHALL follow dated media in their original relative order.

#### Scenario: Capture date ordering

- **WHEN** a collection contains photos and videos with capture datetimes
- **THEN** the media is displayed in ascending capture order

#### Scenario: Missing capture datetime

- **WHEN** a media item lacks a capture datetime
- **THEN** it appears after dated media in its original relative order

### Requirement: Gallery lightbox activation

Activating a photo or video thumbnail SHALL open an interactive lightbox for that media. Photos SHALL support zoom, and videos SHALL play in the lightbox.

#### Scenario: Open photo

- **WHEN** a photo thumbnail is activated
- **THEN** the lightbox opens the photo with zoom available

#### Scenario: Open video

- **WHEN** a video thumbnail is activated
- **THEN** the lightbox opens a playable video

### Requirement: Gallery lightbox toolbar

The lightbox toolbar SHALL provide only fullscreen, autoplay, and close controls.

#### Scenario: Toolbar controls

- **WHEN** the lightbox opens
- **THEN** only fullscreen, autoplay, and close controls are shown

### Requirement: Gallery justified layout

Gallery rows SHALL use a justified layout with a row height of 352px and an 8px gap, rendering five items across on desktop, and the last row SHALL be justified.

#### Scenario: Desktop gallery rows

- **WHEN** a gallery is rendered on a large screen
- **THEN** justified rows use a 352px row height and an 8px gap

### Requirement: Theme switcher synchronization

Every page with a theme control SHALL use the shared theme switcher component. The switcher SHALL initialize all theme controllers on the page from the operating system's color-scheme preference and keep all controllers on the page in sync when one changes.

#### Scenario: Toggle theme with multiple controllers

- **WHEN** a user changes the theme from any controller on a page
- **THEN** every theme controller on the page reflects the new theme

#### Scenario: Open page with system dark preference

- **WHEN** a user opens a page with a dark system color-scheme preference
- **THEN** all theme controllers start in the dark position

### Requirement: Gallery media captions

Each lightbox slide SHALL show available caption metadata as an icon-led responsive caption. At viewport widths of 640px and wider, the caption SHALL use a three-column by three-row layout with no horizontal rules and vertical dividers between columns, sized to its content and centered within the caption area. Each metadata group SHALL form one column: filename, capture datetime, and original resolution in the first column; aperture, shutter, and ISO in the second column; and camera body, lens, and focal length in the third column. Below 640px, the caption SHALL use a continuous line with icon separators. Unavailable metadata SHALL be omitted.

#### Scenario: Caption with EXIF

- **WHEN** a media item includes capture and EXIF metadata
- **THEN** the caption shows the available metadata in filename/datetime/original-resolution, aperture/shutter/ISO, and camera-body/lens/focal-length groups.

#### Scenario: Caption without EXIF

- **WHEN** a media item omits EXIF fields
- **THEN** the caption omits the unavailable fields.

#### Scenario: Wide caption layout

- **WHEN** a lightbox caption is displayed at a viewport width of 640px or wider
- **THEN** the available metadata is arranged in three columns and three rows, with each group forming one column, vertical dividers, no horizontal rules, and the grid sized to its content and centered within the caption area.

#### Scenario: Narrow caption layout

- **WHEN** a lightbox caption is displayed below 640px
- **THEN** the available metadata is displayed as one continuous line with icons separating items.

#### Scenario: Wide caption with missing metadata

- **WHEN** a media item omits some EXIF fields and the caption is displayed at a viewport width of 640px or wider
- **THEN** the unavailable fields are omitted while the remaining items stay in their group columns, preserving the three-column by three-row structure.

#### Scenario: Icon-led metadata

- **WHEN** a media item includes filename, capture datetime, original dimensions, aperture, shutter, ISO, camera body, lens, or focal length
- **THEN** each available item is preceded by its representative icon: photo, calendar, framing scale, aperture, semi-circle shutter, film roll, camera, lens, or distance/separation respectively.

#### Scenario: Camera body consumer name

- **WHEN** a media item has a camera body listed in the constant consumer-name map
- **THEN** the caption displays the mapped consumer name instead of the EXIF code.

#### Scenario: Unmapped camera body

- **WHEN** a media item has a camera body absent from the map
- **THEN** the caption displays the original camera body unchanged.

### Requirement: Gallery thumbnail interaction

The lightbox thumbnail strip SHALL NOT fade or animate when the user hovers over a thumbnail.

#### Scenario: Hover lightbox thumbnail

- **WHEN** a user hovers over a lightbox thumbnail
- **THEN** no fading or hover animation is applied

### Requirement: Lazy media loading

Offscreen gallery triggers and photography card thumbnails SHALL load only when they approach the viewport. Above-the-fold hero images SHALL be allowed to load eagerly.

#### Scenario: Offscreen gallery image

- **WHEN** a gallery trigger is outside the viewport
- **THEN** it is not loaded until it approaches the viewport

#### Scenario: Offscreen photography card thumbnail

- **WHEN** a photography card thumbnail is outside the viewport
- **THEN** it is lazy-loaded

#### Scenario: Above-the-fold hero image

- **WHEN** a hero image is visible on initial page load
- **THEN** it may load eagerly

### Requirement: Photography gallery name filtering

The photography page SHALL fuzzy-filter photoshoot cards by gallery name when the search query is non-empty. A card SHALL remain visible only when its name fuzzy-matches the query and it satisfies the active category filter. An empty query SHALL impose no name constraint.

#### Scenario: Fuzzy name query

- **WHEN** a user enters a non-empty search query
- **THEN** cards whose gallery names fuzzy-match the query remain visible, subject to the active category filter

#### Scenario: Category and name intersection

- **WHEN** a category filter and a non-empty search query are both active
- **THEN** only cards satisfying both filters remain visible

#### Scenario: Empty query

- **WHEN** the search text is cleared
- **THEN** no name constraint applies and the active category filter determines visibility

#### Scenario: No name matches

- **WHEN** the search query matches no gallery names
- **THEN** no photoshoot cards remain visible

### Requirement: Photography search controls

The photography navigation SHALL keep desktop and mobile search inputs synchronized. Each input SHALL show a clear button inside its input container only while that input contains text.

#### Scenario: Synchronized inputs

- **WHEN** a user types in either search input
- **THEN** both inputs contain the same text and filtering uses that text

#### Scenario: Clear button with text

- **WHEN** a search input contains text
- **THEN** its clear button is visible

#### Scenario: Clear button when empty

- **WHEN** a search input is empty
- **THEN** its clear button is hidden

#### Scenario: Clear button action

- **WHEN** a user activates the clear button on a non-empty input
- **THEN** the input becomes empty, the name constraint is cleared, and cards allowed by the active category filter become visible

#### Scenario: Manually cleared text

- **WHEN** a user deletes all search text
- **THEN** the clear button is hidden and category filtering determines visibility

### Requirement: Photography search URL state

Search text SHALL NOT be added to the photography URL. Existing category query parameter behavior SHALL remain unchanged while search is active.

#### Scenario: Typing search

- **WHEN** a user changes the search text
- **THEN** the URL contains no search parameter and any existing category parameter is preserved

#### Scenario: Category change with search

- **WHEN** a user selects or clears the category while search text remains
- **THEN** the category parameter reflects the category action and the search text remains applied

### Requirement: Photography release form action

The photography page SHALL provide a “Sign Release Form” action beside “Book Now”. The action SHALL use the secondary button style, display a signature icon, and link to `/photography/release/`.

#### Scenario: Release form action

- **WHEN** the photography page renders its booking actions
- **THEN** “Sign Release Form” appears beside “Book Now” with the secondary style and a signature icon

### Requirement: Photography booking action icon

The existing “Book Now” action SHALL retain its primary button style and display a booking icon.

#### Scenario: Booking action icon

- **WHEN** the photography page renders the booking action
- **THEN** “Book Now” retains its primary style and includes a booking icon

### Requirement: Release form page route

The site SHALL provide a static client release form page at `/photography/release/`. The page heading and document title SHALL be “Client Photography Release Form”.

#### Scenario: Open release form

- **WHEN** a user opens `/photography/release/`
- **THEN** the static client release form page is displayed with the heading “Client Photography Release Form”

### Requirement: Release form navigation

The release form page SHALL have a navigation bar containing the “Kenneth J. Yang Photography” title link to `/photography/` and the shared theme switcher at the end of the bar. No other navigation items SHALL be present.

#### Scenario: Return to photography page

- **WHEN** the title link in the release form navigation bar is activated
- **THEN** the user is navigated to the main photography page

#### Scenario: Release form navigation content

- **WHEN** the release form page renders its navigation bar
- **THEN** the navigation bar contains the photography title link and the shared theme switcher at the end of the bar, with no other navigation items

### Requirement: Read this agreement section

The “Read this agreement” section SHALL contain the complete agreement text from `model-release-form.docx`, using the website's typography, and no client signing controls.

#### Scenario: Agreement content

- **WHEN** the release form page renders the agreement section
- **THEN** all agreement text from the source document is present in the website's typography

#### Scenario: Agreement section scope

- **WHEN** the agreement section is rendered
- **THEN** it contains agreement text only

### Requirement: Sign the agreement section

The “Sign the agreement” section SHALL provide a drawable signature area, a clear action that erases the drawn signature, and inputs for the client's printed name and email or phone contact. The section SHALL contain only these client signing controls. The clear action SHALL use the warning button style and SHALL be disabled when the canvas contains no drawing, and enabled once a drawing exists. The signing controls SHALL be structured with daisyUI form fieldsets (a fieldset with a legend for the signature area, and a fieldset with a label for each input).

#### Scenario: Draw a signature

- **WHEN** a user draws in the signature area
- **THEN** the drawn signature is retained for the printed form

#### Scenario: Enter client details

- **WHEN** a user enters a printed name and email or phone contact
- **THEN** both values are retained for the printed form and email action

#### Scenario: Clear signature

- **WHEN** a user activates the clear action after drawing
- **THEN** the drawn signature is erased

#### Scenario: Clear button gating

- **WHEN** the canvas is empty
- **THEN** the clear action is disabled and uses the warning button style
- **WHEN** a user draws in the signature area
- **THEN** the clear action becomes enabled
- **WHEN** the user clears the drawing
- **THEN** the clear action becomes disabled again

### Requirement: Printable release form

The release form SHALL provide separate “Download” and “Send” sections in that order. “Download” SHALL open the browser print dialog without a heading. The printed form SHALL contain only the agreement text and a single-column client signature block with the signature, printed name, email or phone contact, and current date, with no photographer signature or date lines. The block SHALL reflect the current drawing and inputs at print time, including browser-initiated printing.

#### Scenario: Print completed release form

- **WHEN** a user activates “Download” after signing and entering client details
- **THEN** the print dialog opens with the agreement text and the completed client signature block

#### Scenario: Automate printed dates

- **WHEN** the release form is printed
- **THEN** the client date is the current date and no photographer signature or date lines appear

#### Scenario: Mirrored signature layout

- **WHEN** the release form is printed
- **THEN** no mirrored photographer signature or date block appears in the printed form

#### Scenario: Client-only signature layout

- **WHEN** the release form is printed
- **THEN** the signature image, horizontal line, and “Client Signature” label stay together, the printed name, email or phone contact, and date fields have vertical spacing between them in one column with a larger gap after the label than between subsequent fields, the spacing is visible in the printed output, and no photographer signature or date block appears

### Requirement: Printed signature block spacing

The printed signature block SHALL have vertical spacing between the signature group and each subsequent client field and between those fields in one column, with a larger gap between the “Client Signature” label and the printed name than between the subsequent fields. The spacing SHALL be visible in the printed output; the fields SHALL be rendered so the global print stylesheet reset (which zeroes `p` padding) cannot suppress it.

#### Scenario: Spaced single-column signature block

- **WHEN** the release form is printed
- **THEN** the signature image, horizontal line, and “Client Signature” label stay together, the printed name sits below a visibly larger gap than the gaps between the printed name, email or phone contact, and date fields, and no photographer signature or date block appears

### Requirement: Send release form email

The “Send” section SHALL provide a “Send it to Kenneth” mail action addressed to `kjy@is88.com`. It SHALL be disabled until the “Download” action has been activated at least once. Its subject SHALL be `Client photography release form: <client name>`, using the current client name, and its body SHALL be exactly `Attach the completed release form and send the email!`.

#### Scenario: Send before download

- **WHEN** the release form page first renders
- **THEN** “Send it to Kenneth” is disabled

#### Scenario: Send after download

- **WHEN** a user activates “Download” and then enters a client name and activates “Send it to Kenneth”
- **THEN** “Send it to Kenneth” is enabled and the mail action addresses Kenneth and uses the entered name in the subject and the exact requested body

#### Scenario: Use updated client name

- **WHEN** the client name changes before the mail action is used
- **THEN** the mail action uses the updated client name
