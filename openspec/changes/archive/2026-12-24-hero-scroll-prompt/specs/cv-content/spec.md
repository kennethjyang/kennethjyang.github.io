# Spec Delta

## ADDED Requirements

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
