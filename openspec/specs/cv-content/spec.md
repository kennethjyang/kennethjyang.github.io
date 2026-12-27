# cv-content Specification

## Purpose

Provides independent typed content sources for the full CV and condensed resume, permitting duplicated text while preserving each representation's section-specific content.

## Requirements

### Requirement: Independent CV collections

The system SHALL render the full CV and condensed resume from independent content sources for each representation. Resume-specific selections, condensed text, bullets, and technology tags SHALL be explicit in the resume content source. Duplicated content across sources SHALL be permitted.

#### Scenario: CV content update

- **WHEN** a full CV section entry is updated
- **THEN** the full CV reflects the update without changing condensed resume content

#### Scenario: Resume content update

- **WHEN** a condensed resume section entry is updated
- **THEN** only the condensed resume reflects the update without changing full CV content

### Requirement: Additive CV placement

The CV presentation SHALL be added below the existing hero without replacing or changing the Science or Photography buttons.

#### Scenario: Hero controls preserved

- **WHEN** the CV page is rendered
- **THEN** the existing hero and both buttons remain unchanged above the CV presentation

### Requirement: Themed display

The on-screen CV SHALL use the site's default daisyUI theme for typography and colors rather than reproducing the Typst documents' visual styling.

#### Scenario: Default theme display

- **WHEN** either CV view is displayed
- **THEN** its typography and colors come from the active site theme

### Requirement: Full CV representation

The full CV SHALL include the summary, contact links, work experience, education, publications, conferences and talks, fellowships and scholarships, and awards represented by the reference CV content.

#### Scenario: Full CV selected

- **WHEN** the visitor selects the full CV tab
- **THEN** all full CV sections and entries are visible in the reference CV order

### Requirement: Condensed resume representation

The condensed resume SHALL include education, publications, recent work experience, fellowships and awards, and highlighted personal achievements. Its work entries SHALL retain their resume-specific bullets, advisers, and technology tags.

#### Scenario: Resume selected

- **WHEN** the visitor selects the condensed resume tab
- **THEN** only the condensed resume sections and entries are visible in the reference resume order

### Requirement: Tab view selection

The system SHALL let the visitor select exactly one of the full CV or condensed resume views using tabs.

#### Scenario: Switching views

- **WHEN** the visitor selects the other tab
- **THEN** the selected view replaces the previously visible view without a navigation or page reload

#### Scenario: Initial view

- **WHEN** the page first loads
- **THEN** exactly one full CV or condensed resume view is selected and visible

### Requirement: CV scroll guidance

The on-screen hero SHALL display a prompt at its bottom edge indicating that the CV continues below.

#### Scenario: Prompt displayed

- **WHEN** the page first loads
- **THEN** the prompt is visible at the bottom edge of the hero and the CV remains below the hero

### Requirement: Non-interactive CV guidance

The CV scroll prompt SHALL provide guidance without adding a link or focusable control.

#### Scenario: Prompt is not interactive

- **WHEN** the visitor encounters the prompt
- **THEN** it does not add a link or focusable control to the page

### Requirement: CV guidance animation

The CV scroll prompt SHALL use subtle motion by default and stop animating when the visitor requests reduced motion.

#### Scenario: Standard motion

- **WHEN** the page is rendered without a reduced-motion preference
- **THEN** the prompt uses subtle motion

#### Scenario: Reduced motion

- **WHEN** the visitor requests reduced motion
- **THEN** the prompt does not animate

### Requirement: Smooth page scrolling

Page scrolling SHALL be smooth by default and use immediate scrolling when the visitor requests reduced motion.

#### Scenario: Standard motion

- **WHEN** the page is rendered without a reduced-motion preference
- **THEN** page scrolling uses smooth behavior

#### Scenario: Reduced motion

- **WHEN** the visitor requests reduced motion
- **THEN** page scrolling does not use smooth behavior
