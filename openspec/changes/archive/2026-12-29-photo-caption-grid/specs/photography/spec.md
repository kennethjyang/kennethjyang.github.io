# Spec Delta

## MODIFIED Requirements

### Requirement: Gallery media captions

Each lightbox slide SHALL show available caption metadata as an icon-led responsive caption. At viewport widths of 640px and wider, the caption SHALL use a three-column by three-row layout with no horizontal rules and vertical dividers between columns; below 640px, the caption SHALL use a continuous line with icon separators. Unavailable metadata SHALL be omitted.

#### Scenario: Caption with EXIF

- **WHEN** a media item includes capture and EXIF metadata
- **THEN** the caption shows the available metadata in filename/datetime/original-resolution, aperture/shutter/ISO, and camera-body/lens/focal-length groups.

#### Scenario: Caption without EXIF

- **WHEN** a media item omits EXIF fields
- **THEN** the caption omits the unavailable fields.

#### Scenario: Wide caption layout

- **WHEN** a lightbox caption is displayed at a viewport width of 640px or wider
- **THEN** the available metadata is arranged in three columns and three rows with vertical dividers and no horizontal rules.

#### Scenario: Narrow caption layout

- **WHEN** a lightbox caption is displayed below 640px
- **THEN** the available metadata is displayed as one continuous line with icons separating items.

#### Scenario: Icon-led metadata

- **WHEN** a media item includes filename, capture datetime, original dimensions, aperture, shutter, ISO, camera body, lens, or focal length
- **THEN** each available item is preceded by its representative icon: photo, calendar, framing scale, aperture, semi-circle shutter, film roll, camera, lens, or distance/separation respectively.

#### Scenario: Camera body consumer name

- **WHEN** a media item has a camera body listed in the constant consumer-name map
- **THEN** the caption displays the mapped consumer name instead of the EXIF code.

#### Scenario: Unmapped camera body

- **WHEN** a media item has a camera body absent from the map
- **THEN** the caption displays the original camera body unchanged.
