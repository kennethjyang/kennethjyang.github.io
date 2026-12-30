# Spec Delta

## ADDED Requirements

### Requirement: Photography release form action

The photography page SHALL provide a “Sign Release Form” action beside “Book Now”. The action SHALL use the secondary button style, display a signature icon, and link to `/photography/release/`.

#### Scenario: Release form action

- **WHEN** the photography page renders its booking actions
- **THEN** “Sign Release Form” appears beside “Book Now” with the secondary style and a signature icon

### Requirement: Photography booking action icon

The existing “Book Now” action SHALL retain its primary button style and display a booking icon.

#### Scenario: Booking action icon

- **WHEN** the photography page renders the booking action
- **THEN** “Book Now” retains its primary style and includes a booking icon

### Requirement: Release form page route

The site SHALL provide a static client release form page at `/photography/release/`. The page heading and document title SHALL be “Client Photography Release Form”.

#### Scenario: Open release form

- **WHEN** a user opens `/photography/release/`
- **THEN** the static client release form page is displayed with the heading “Client Photography Release Form”

### Requirement: Release form navigation

The release form page SHALL have a navigation bar containing only the “Kenneth J. Yang Photography” title link to `/photography/`.

#### Scenario: Return to photography page

- **WHEN** the title link in the release form navigation bar is activated
- **THEN** the user is navigated to the main photography page

#### Scenario: Release form navigation content

- **WHEN** the release form page renders its navigation bar
- **THEN** no navigation items other than the photography title link are present

### Requirement: Read this agreement section

The “Read this agreement” section SHALL contain the complete agreement text from `model-release-form.docx`, using the website's typography, and no client signing controls.

#### Scenario: Agreement content

- **WHEN** the release form page renders the agreement section
- **THEN** all agreement text from the source document is present in the website's typography

#### Scenario: Agreement section scope

- **WHEN** the agreement section is rendered
- **THEN** it contains agreement text only

### Requirement: Sign the agreement section

The “Sign the agreement” section SHALL provide a drawable signature area, a clear action that erases the drawn signature, and inputs for the client's printed name and email or phone contact. The section SHALL contain only these client signing controls. The clear action SHALL use the warning button style and SHALL be disabled when the canvas contains no drawing, and enabled once a drawing exists. The signing controls SHALL be structured with daisyUI form fieldsets (a fieldset with a legend for the signature area, and a fieldset with a label for each input).

#### Scenario: Draw a signature

- **WHEN** a user draws in the signature area
- **THEN** the drawn signature is retained for the printed form

#### Scenario: Enter client details

- **WHEN** a user enters a printed name and email or phone contact
- **THEN** both values are retained for the printed form and email action

#### Scenario: Clear signature

- **WHEN** a user activates the clear action after drawing
- **THEN** the drawn signature is erased

#### Scenario: Clear button gating

- **WHEN** the canvas is empty
- **THEN** the clear action is disabled and uses the warning button style
- **WHEN** a user draws in the signature area
- **THEN** the clear action becomes enabled
- **WHEN** the user clears the drawing
- **THEN** the clear action becomes disabled again

### Requirement: Printable release form

The release form page SHALL provide a separate “Download” section before a separate “Send” section. The “Download” section SHALL provide a “Download” action that opens the browser print dialog and SHALL contain no heading. The printed form SHALL contain only the agreement text and a bottom signature block with the client signature, printed name, email or phone contact, current date, and blank photographer signature and date lines. The printed signature block SHALL reflect the current drawing and inputs at print time, including when printing via the browser's own print command.

#### Scenario: Print completed release form

- **WHEN** a user activates “Download” after signing and entering client details
- **THEN** the print dialog opens with the agreement text and the completed client signature block

#### Scenario: Automate printed dates

- **WHEN** the release form is printed
- **THEN** the client date is the current date and the photographer signature and date lines remain blank

#### Scenario: Mirrored signature layout

- **WHEN** the release form is printed
- **THEN** both the client and photographer signature blocks show a blank space above a horizontal line, with the “Client Signature” / “Photographer Signature” label below the line, and the photographer Date line below its label with the same spacing as the client Printed Name line below its signature line

### Requirement: Send release form email

The “Send” section SHALL provide a “Send it to Kenneth” mail action addressed to `kjy@is88.com`. It SHALL be disabled until the “Download” action has been activated at least once. Its subject SHALL be `Client photography release form: <client name>`, using the current client name, and its body SHALL be exactly `Attach the completed release form and send the email!`.

#### Scenario: Send before download

- **WHEN** the release form page first renders
- **THEN** “Send it to Kenneth” is disabled

#### Scenario: Send after download

- **WHEN** a user activates “Download” and then enters a client name and activates “Send it to Kenneth”
- **THEN** “Send it to Kenneth” is enabled and the mail action addresses Kenneth and uses the entered name in the subject and the exact requested body

#### Scenario: Use updated client name

- **WHEN** the client name changes before the mail action is used
- **THEN** the mail action uses the updated client name
