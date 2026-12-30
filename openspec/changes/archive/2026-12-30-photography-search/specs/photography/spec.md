# Spec Delta

## ADDED Requirements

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
