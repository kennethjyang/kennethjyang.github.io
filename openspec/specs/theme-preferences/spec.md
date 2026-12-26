# theme-preferences Specification

## Purpose

Allows visitors to use the system light or dark theme by default while offering a temporary manual override for the current page session.

## Requirements

### Requirement: System theme default

The page SHALL use the visitor's system light or dark theme preference on
initial load, until a manual theme choice is made. An inline script SHALL set
the theme-controller checkbox's initial `checked` state from
`prefers-color-scheme` at load; the checkbox state is the sole source of
truth after load, and system preference changes while the page is open SHALL
not update the theme until reload.

#### Scenario: System preference applied

- **WHEN** the page loads without a manual theme choice
- **THEN** the page uses the current system light or dark theme, and the
  toggle's checked state and icon reflect it

#### Scenario: System preference changes after load

- **WHEN** the system theme changes while the page is open
- **THEN** the theme remains as set by the checkbox until the page reloads

### Requirement: Session-only manual override

Activating the theme toggle SHALL switch between light and dark themes for the
current page session without persisting the choice. The toggle SHALL be a
single daisyUI theme-controller checkbox with `value="dark"` inside a
`swap swap-rotate` label; checking it SHALL apply the `dark` theme through
daisyUI's theme-controller mechanism, and unchecking it SHALL return to the
`light` default.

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

The hero SHALL include an icon-only theme toggle with sun and moon icons at
its top-right corner, implemented as a daisyUI `swap swap-rotate` label whose
`swap-off` face shows the sun and `swap-on` face shows the moon, each icon
using the filled `h-10 w-10 fill-current` sizing from the daisyUI theme
controller example. The toggle SHALL be positioned absolutely at the top-right
of the hero, above the hero content.

#### Scenario: Toggle displayed

- **WHEN** the page renders
- **THEN** the sun-and-moon toggle is visible at the top-right corner of the hero

### Requirement: Theme toggle accessibility

The theme toggle SHALL expose an accessible name that identifies the theme
action to keyboard and assistive-technology users.

#### Scenario: Toggle focused

- **WHEN** a keyboard or assistive-technology user encounters the theme toggle
- **THEN** its accessible name identifies the light or dark theme action
