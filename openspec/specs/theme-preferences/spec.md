# theme-preferences Specification

## Purpose

Allows visitors to use the system light or dark theme by default while offering a temporary manual override for the current page session.

## Requirements

### Requirement: System theme default

The page SHALL use the visitor's system light or dark theme preference until a manual theme choice is made.

#### Scenario: System preference applied

- **WHEN** the page loads without a manual theme choice
- **THEN** the page uses the current system light or dark theme

#### Scenario: System preference changes

- **WHEN** the system theme changes while no manual choice is active
- **THEN** the page updates to the new system theme

### Requirement: Session-only manual override

Activating the theme toggle SHALL switch between light and dark themes for the current page session without persisting the choice.

#### Scenario: Manual override selected

- **WHEN** the visitor activates the theme toggle
- **THEN** the opposite light or dark theme is applied for the current page session

#### Scenario: Manual override takes precedence

- **WHEN** the system theme changes while a manual choice is active
- **THEN** the manual light or dark theme remains applied

#### Scenario: Reload restores system default

- **WHEN** the page is reloaded after a manual override
- **THEN** the page again follows the system theme

### Requirement: Theme toggle presentation

The hero SHALL include a subtle icon-only theme toggle with sun and moon icons at its top-right corner.

#### Scenario: Toggle displayed

- **WHEN** the page renders
- **THEN** the subtle sun-and-moon toggle is visible at the top-right corner of the hero

### Requirement: Theme toggle accessibility

The theme toggle SHALL expose an accessible name that identifies the theme action to keyboard and assistive-technology users.

#### Scenario: Toggle focused

- **WHEN** a keyboard or assistive-technology user encounters the theme toggle
- **THEN** its accessible name identifies the light or dark theme action
