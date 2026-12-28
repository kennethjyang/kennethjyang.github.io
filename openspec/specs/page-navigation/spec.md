# page-navigation Specification

## Purpose

Provides a consistent way for visitors to return to the top of any site page after scrolling through long content.

## Requirements

### Requirement: Back-to-top visibility

Every site page SHALL provide a subtle floating back-to-top control that remains hidden until the page is scrolled. The control SHALL appear only after the user scrolls beyond the page's top region and SHALL NOT obscure the page when hidden.

#### Scenario: Scroll down a long page

- **WHEN** a user scrolls down a long page
- **THEN** the back-to-top control becomes visible without dominating the page

#### Scenario: Open a page without scrolling

- **WHEN** a user opens a page without scrolling
- **THEN** the back-to-top control remains hidden

### Requirement: Back-to-top activation

Activating the back-to-top control SHALL return the page to its top.

#### Scenario: Activate back-to-top

- **WHEN** a user activates the back-to-top control
- **THEN** the page returns to the top
