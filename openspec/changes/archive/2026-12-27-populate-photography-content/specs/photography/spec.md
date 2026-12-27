# Spec Delta

## MODIFIED Requirements

### Requirement: Photoshoot catalog data

The catalog SHALL represent each photoshoot with a name, event date, string tags, collections, and a thumbnail reference. The tag array SHALL be allowed to be empty.

#### Scenario: Photoshoot with nested collections

- **WHEN** a photoshoot contains multiple collections
- **THEN** the catalog retains the photoshoot metadata and collection structure

#### Scenario: Photoshoot without tags

- **WHEN** a photoshoot has an empty tag array
- **THEN** the catalog retains the photoshoot and passes build-time validation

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
