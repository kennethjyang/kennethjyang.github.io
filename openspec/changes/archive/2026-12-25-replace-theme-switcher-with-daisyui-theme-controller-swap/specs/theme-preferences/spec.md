# theme-preferences Specification (Delta)

## MODIFIED Requirements

### Requirement: System theme default

The page SHALL use the visitor's system light or dark theme preference until a
manual theme choice is made. The default checked state of the theme-controller
radio group SHALL be derived from the system preference so the page renders
the system theme without a separate theme-setting script.

#### Scenario: System preference applied

- **WHEN** the page loads without a manual theme choice
- **THEN** the page uses the current system light or dark theme

#### Scenario: System preference changes

- **WHEN** the system theme changes while no manual choice is active
- **THEN** the page updates to the new system theme

### Requirement: Session-only manual override

Activating the theme toggle SHALL switch between light and dark themes for the
current page session without persisting the choice. The toggle SHALL be a
daisyUI theme-controller radio group with `light` and `dark` values; selecting
a radio SHALL apply its theme through daisyUI's theme-controller mechanism.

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

The hero SHALL include a subtle icon-only theme toggle with sun and moon icons
at its top-right corner, implemented as a daisyUI `swap` component whose
`swap-on`/`swap-off` faces show the opposite theme's icon. The toggle SHALL
retain the `btn btn-ghost btn-circle btn-sm` styling at the same
top-right position.

#### Scenario: Toggle displayed

- **WHEN** the page renders
- **THEN** the subtle sun-and-moon toggle is visible at the top-right corner of the hero

### Requirement: Theme toggle accessibility

The theme toggle SHALL expose an accessible name that identifies the theme
action to keyboard and assistive-technology users.

#### Scenario: Toggle focused

- **WHEN** a keyboard or assistive-technology user encounters the theme toggle
- **THEN** its accessible name identifies the light or dark theme action

## REMOVED Requirements

None. All existing requirements are modified in place to name the
theme-controller implementation; no requirement is deleted.
