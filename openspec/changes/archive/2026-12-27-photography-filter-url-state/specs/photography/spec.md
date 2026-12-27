# Spec Delta

## ADDED Requirements

### Requirement: Photography filter URL parameter

The active photography category filter SHALL be represented by a `category` query parameter with value `fashion`, `music`, or `event`. When no category filter is active, the parameter SHALL be absent.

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
