# User Stories

## Epics Overview
1. Account & Platform Foundation
2. Order Management & Tracking
3. Financial Documents
4. Customer Support Center

## Account & Platform Foundation

### Secure Mobile Authentication

**ID**: US-001
**Persona**: Unknown User
**Priority**: must-have
**Complexity**: medium
**Status**: draft

**Story**:
As David Thompson, I want to securely log in to the portal using my existing credentials so that I can access my order data while working remotely at job sites.

**Acceptance Criteria**:
1. Given a user enters valid credentials, when they submit the form, then the system must generate a JWT for session management.
2. Given an unauthenticated user, when they attempt to access protected routes, then they must be redirected to the login page.
3. Given a mobile user, when the session expires after inactivity, then they should be prompted to re-login without losing their current navigation context.



---

### Dark Mode Toggle

**ID**: US-002
**Persona**: Unknown User
**Priority**: could-have
**Complexity**: low
**Status**: draft

**Story**:
As Elena Rodriguez, I want to switch the interface to a dark mode theme so that I can view the app comfortably in low-light environments without eye strain.

**Acceptance Criteria**:
1. Given the user is on any page, when they toggle the theme switch, then the UI colors must invert to the defined dark palette immediately.
2. Given a user has selected dark mode, when they refresh the page or log out, then the preference must be persisted in local storage.
3. Given the system is in dark mode, when viewing text, then the contrast ratio must meet WCAG AA standards.

**Dependencies**: US-001

---

## Order Management & Tracking

### Responsive Order List

**ID**: US-003
**Persona**: Unknown User
**Priority**: must-have
**Complexity**: medium
**Status**: draft

**Story**:
As David Thompson, I want to view a responsive list of my recent orders on my tablet so that I can quickly show proof of purchase to clients on-site.

**Acceptance Criteria**:
1. Given a tablet viewport, when the order history loads, then the layout must adjust to a card-based view rather than a wide table.
2. Given the order list, when an order is clicked, then a detailed view must open showing items, dates, and costs.
3. Given a list of orders, when the API is fetching data, then a skeleton loader should be displayed to indicate activity.

**Dependencies**: US-001

---

### Pending Shipment Status

**ID**: US-004
**Persona**: Unknown User
**Priority**: should-have
**Complexity**: low
**Status**: draft

**Story**:
As Marcus Chen, I want to quickly filter for only 'Pending' or 'In-Transit' shipments so that I can update my internal inventory schedules without searching through completed orders.

**Acceptance Criteria**:
1. Given the order history view, when I select the 'In-Transit' filter, then only orders with active shipments should be displayed.
2. Given the filtered list, when viewing the status column, then distinct color-coded badges should indicate the specific status.
3. Given no orders match the filter, when the list updates, then a 'No pending shipments found' message should appear.

**Dependencies**: US-003

---

### Real-Time Tracking Integration

**ID**: US-005
**Persona**: Unknown User
**Priority**: must-have
**Complexity**: high
**Status**: draft

**Story**:
As Elena Rodriguez, I want to see the real-time location of my package within the portal so that I don't have to call customer service to ask 'Where is my order?'.

**Acceptance Criteria**:
1. Given a specific order view, when the order is shipped, then a tracking number and direct link to the carrier's tracking page must be visible.
2. Given the API integration, when the carrier updates status, then the portal should reflect the latest 'Expected Delivery Date'.
3. Given a delivered item, when viewing the timeline, then the final delivery timestamp and location must be shown.

**Dependencies**: US-003

---

## Financial Documents

### Single Invoice PDF Generation

**ID**: US-006
**Persona**: Unknown User
**Priority**: must-have
**Complexity**: medium
**Status**: draft

**Story**:
As David Thompson, I want to download a PDF invoice for a specific past order so that I can file it for tax purposes immediately.

**Acceptance Criteria**:
1. Given an order detail view, when the user clicks 'Download Invoice', then a PDF file should be generated and downloaded within 5 seconds.
2. Given the generated PDF, when opened, then it must contain the correct company branding, tax ID, and line-item breakdown.
3. Given an order that has not been billed yet, when viewing the page, then the download button should be disabled with a tooltip explaining why.

**Dependencies**: US-003

---

### Bulk Invoice Export

**ID**: US-007
**Persona**: Unknown User
**Priority**: should-have
**Complexity**: high
**Status**: draft

**Story**:
As Marcus Chen, I want to select multiple orders and download their invoices simultaneously so that I can complete my monthly reconciliation without manual downloading.

**Acceptance Criteria**:
1. Given the order history list, when I use checkboxes to select multiple orders, then a 'Download Selected Invoices' action must become available.
2. Given the download action is triggered, when the server processes the request, then the user should receive a single ZIP file containing individual PDFs.
3. Given a selection of over 50 invoices, when requested, then the system should provide a progress indicator or background job notification.

**Dependencies**: US-006

---

## Customer Support Center

### Support Ticket Submission

**ID**: US-008
**Persona**: Unknown User
**Priority**: must-have
**Complexity**: medium
**Status**: draft

**Story**:
As Elena Rodriguez, I want to submit a support ticket regarding a specific order directly from the portal so that I don't have to sit on hold on the phone.

**Acceptance Criteria**:
1. Given the support page, when I select 'Report Issue', then I must be able to link the ticket to a specific order ID from a dropdown list.
2. Given the form is filled, when submitted, then a new ticket ID must be generated and displayed to the user.
3. Given a successful submission, when the page refreshes, then the ticket should appear in the 'My Support Requests' list with status 'Open'.

**Dependencies**: US-001

---

### Photo Upload for Claims

**ID**: US-009
**Persona**: Unknown User
**Priority**: must-have
**Complexity**: medium
**Status**: draft

**Story**:
As Elena Rodriguez, I want to upload photos of damaged packaging directly to my support ticket so that the resolution process can start immediately.

**Acceptance Criteria**:
1. Given the ticket submission form, when I tap the upload button on mobile, then it should trigger the native camera or file picker.
2. Given a selected file, when uploading, then the system must validate the file type (JPG/PNG) and size (max 5MB).
3. Given a successful upload, when reviewing the ticket, then a thumbnail preview of the image should be visible.

**Dependencies**: US-008

---


*Generated by ASLA Product Agent*
