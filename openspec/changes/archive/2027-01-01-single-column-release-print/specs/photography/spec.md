# Spec Delta

## MODIFIED Requirements

### Requirement: Printable release form

The release form SHALL provide separate “Download” and “Send” sections in that order. “Download” SHALL open the browser print dialog without a heading. The printed form SHALL contain only the agreement text and a single-column client signature block with the signature, printed name, email or phone contact, and current date, with no photographer signature or date lines. The block SHALL reflect the current drawing and inputs at print time, including browser-initiated printing.

#### Scenario: Print completed release form

- **WHEN** a user activates “Download” after signing and entering client details
- **THEN** the print dialog opens with the agreement text and the completed client signature block

#### Scenario: Automate printed dates

- **WHEN** the release form is printed
- **THEN** the client date is the current date and no photographer signature or date lines appear

#### Scenario: Mirrored signature layout

- **WHEN** the release form is printed
- **THEN** no mirrored photographer signature or date block appears in the printed form

#### Scenario: Client-only signature layout

- **WHEN** the release form is printed
- **THEN** the signature image, horizontal line, and “Client Signature” label stay together, the printed name, email or phone contact, and date fields have vertical spacing between them in one column with a larger gap after the label than between subsequent fields, the spacing is visible in the printed output, and no photographer signature or date block appears

## ADDED Requirements

### Requirement: Printed signature block spacing

The printed signature block SHALL have vertical spacing between the signature group and each subsequent client field and between those fields in one column, with a larger gap between the “Client Signature” label and the printed name than between the subsequent fields. The spacing SHALL be visible in the printed output; the fields SHALL be rendered so the global print stylesheet reset (which zeroes `p` padding) cannot suppress it.

#### Scenario: Spaced single-column signature block

- **WHEN** the release form is printed
- **THEN** the signature image, horizontal line, and “Client Signature” label stay together, the printed name sits below a visibly larger gap than the gaps between the printed name, email or phone contact, and date fields, and no photographer signature or date block appears
