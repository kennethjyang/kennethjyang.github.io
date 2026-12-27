# Spec Delta

## REMOVED Requirements

### Requirement: Unified CV content

**Reason**: The full CV and condensed resume now use independent content sources, and duplicated text is permitted.
**Migration**: Use the Independent CV collections requirement in this change.

## ADDED Requirements

### Requirement: Independent CV collections

The system SHALL render the full CV and condensed resume from independent content sources for each representation. Resume-specific selections, condensed text, bullets, and technology tags SHALL be explicit in the resume content source. Duplicated content across sources SHALL be permitted.

#### Scenario: CV content update

- **WHEN** a full CV section entry is updated
- **THEN** the full CV reflects the update without changing condensed resume content

#### Scenario: Resume content update

- **WHEN** a condensed resume section entry is updated
- **THEN** only the condensed resume reflects the update without changing full CV content
