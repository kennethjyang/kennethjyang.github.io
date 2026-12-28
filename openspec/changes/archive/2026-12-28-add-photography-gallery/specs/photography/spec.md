# Spec Delta

## MODIFIED Requirements

### Requirement: Collection contents

Each collection SHALL contain a name, description, and ordered media items. Purchase links SHALL belong to the photoshoot rather than an individual collection.

#### Scenario: Collection with purchase link

- **WHEN** a collection includes a purchase link
- **THEN** the collection is invalid because purchase links are gallery-level

#### Scenario: Collection without purchase link

- **WHEN** a collection omits a purchase link
- **THEN** the collection remains valid without one

### Requirement: Gallery routes

Each photoshoot SHALL generate a static gallery at a route derived from its slugified name and event date in YYYY-MM-DD format. The gallery SHALL render the selected collection rather than all collections in their stored order.

#### Scenario: Gallery route and ordering

- **WHEN** a photoshoot named "TCD Showcase 2025 Photos" has event date "2025-05-18"
- **THEN** its gallery is generated at `/photography/tcd-showcase-2025-photos-2025-05-18/` and renders the selected collection with capture-date ordering

## ADDED Requirements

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

Each lightbox slide SHALL show a caption containing the filename, capture datetime when present, and available EXIF metadata such as camera body, lens, focal length, aperture, shutter, ISO, and original dimensions. Unavailable metadata SHALL be omitted.

#### Scenario: Caption with EXIF

- **WHEN** a media item includes capture and EXIF metadata
- **THEN** the caption shows the available metadata

#### Scenario: Caption without EXIF

- **WHEN** a media item omits EXIF fields
- **THEN** the caption omits the unavailable fields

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
