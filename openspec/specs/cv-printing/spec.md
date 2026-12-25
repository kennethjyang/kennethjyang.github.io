# cv-printing Specification

## Purpose

Allows visitors to print the currently selected CV representation as a clean A4 document without unrelated page controls appearing in the output.

## Requirements

### Requirement: Active view printing

When the visitor activates the download button, the system SHALL initiate browser printing for the currently selected view only.

#### Scenario: Full CV printing

- **WHEN** the full CV tab is selected and the download button is activated
- **THEN** the print preview contains the full CV and not the condensed resume

#### Scenario: Resume printing

- **WHEN** the condensed resume tab is selected and the download button is activated
- **THEN** the print preview contains only the condensed resume

### Requirement: A4 output

Printed output SHALL use A4 paper with explicit page margins and section or entry page-break rules appropriate to the selected representation.

#### Scenario: Print preview page size

- **WHEN** the browser print preview is opened
- **THEN** the selected output is configured for A4 paper

### Requirement: Clean print layout

The hero, tab controls, and download controls SHALL be excluded from printed output.

#### Scenario: Unrelated controls hidden

- **WHEN** any CV view is printed
- **THEN** the hero, tab controls, and download controls do not appear in the print preview

### Requirement: Compact print structure

Printed CV content SHALL use a compact, strict structure with reduced decorative spacing instead of the display layout's larger padding and playful structures.

#### Scenario: Display spacing excluded from print

- **WHEN** either CV view is printed
- **THEN** display-only spacing and decorative structures are replaced by the compact print layout

### Requirement: Single-page resume printing

The condensed resume SHALL fit on one A4 printed page without clipping or overflowing its content.

#### Scenario: Resume fits one page

- **WHEN** the default condensed resume content is printed
- **THEN** its complete content fits on one A4 page
