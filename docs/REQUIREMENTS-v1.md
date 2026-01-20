# Customer Portal - Requirements Document

## Iteration 1

## Project Description
A self-service customer portal where users can view their orders, submit support tickets, track shipments, and download invoices.

## Customer Persona
- **Name**: Sarah Jenkins
- **Role**: Director of Customer Operations
- **Goals**: Reduce the volume of repetitive 'Where Is My Order' (WISMO) phone calls by at least 40%; Enable 24/7 customer access to financial documents without manual intervention from the billing department; Consolidate support ticket management into a single digital stream for better agent accountability

## Target Users
- **Marcus Chen** (B2B Procurement Officer): Download multiple PDF invoices for monthly reconciliation without contacting billing
- **Elena Rodriguez** (Direct Consumer): Track shipment locations in real-time from her smartphone
- **David Thompson** (Small Business Owner): Find the exact delivery date of a specific order with minimal clicks

## Key User Stories (Must-Have)
- Secure Mobile Authentication
- Responsive Order List
- Real-Time Tracking Integration
- Single Invoice PDF Generation
- Support Ticket Submission

## User Feedback Incorporated
Initial iteration - no previous feedback

## Refined Requirements
# Technical Specification: Customer Self-Service Portal

## 1. Project Overview
A cross-platform, responsive web application designed to empower customers to manage their post-purchase lifecycle. The portal focuses on mobility, real-time data transparency, and administrative autonomy.

## 2. Technical Stack (Recommended)
*   **Frontend:** React (Next.js) with Tailwind CSS for utility-first styling.
*   **State Management:** React Query (for server state) and Zustand (for UI state).
*   **Backend:** Node.js (NestJS) or Go.
*   **Authentication:** Auth0 or Clerk (Supporting OAuth2, MFA, and Biometrics).
*   **Database:** PostgreSQL (Order/User data) + Redis (Tracking cache).
*   **External Integrations:** EasyPost/AfterShip (Tracking), Stripe/QuickBooks (Invoices), Mapbox (Visual tracking).

---

## 3. UI/UX Design Tokens
To ensure accessibility and readability for on-site users (like David Thompson), the system uses a high-contrast, "Utility-First" design language.

| Category | Token Name | Value | Use Case |
| :--- | :--- | :--- | :--- |
| **Colors** | `color-primary` | #0284C7 (Sky 600) | Primary actions, branding. |
| | `color-success` | #16A34A (Green 600) | Delivered status, Paid invoices. |
| | `color-warning` | #D97706 (Amber 600) | Pending shipments, Overdue. |
| | `color-bg-site` | #F8FAFC (Slate 50) | Main background for glare reduction. |
| **Typography** | `font-main` | Inter, Sans-serif | High legibility on mobile. |
| | `text-base` | 16px (1rem) | Minimum for body text (mobile-first). |
| **Spacing** | `spacing-touch` | 44px / 48px | Minimum hit target for mobile buttons. |
| **Elevation** | `shadow-card` | 0 4px 6px -1px rgb(0 0 0 / 0.1) | Order list items on tablet. |

---

## 4. Component Breakdown

### A. Atomic Components (Atoms)
*   **StatusBadge:** Color-coded pill (e.g., "In-Transit" = Blue).
*   **DownloadButton:** Icon-led button with loading state for PDF generation.
*   **FilterChip:** Toggleable UI element for shipment status.
*   **SearchInput:** Persistent bar with clear-action.

### B. Molecular Components (Molecules)
*   **OrderCard:** Summarized view including Order ID, Date, Total, and Status Badge.
*   **TrackingTimeline:** Vertical stepper showing package milestones.
*   **AuthForm:** Secure login fields with "Remember Me" and "Biometric Prompt" hooks.

### C. Organisms (Modules)
*   **ResponsiveOrderGrid:** Adaptive layout (1 col mobile, 2 col tablet, 3 col desktop).
*   **LiveMapModule:** Integrated Mapbox view showing real-time courier coordinates.
*   **DocumentManager:** List view of downloadable assets (Invoices, Packing Slips).

---

## 5. Functional Requirements & Implementation Logic

### 5.1 Secure Mobile Authentication
*   **Logic:** Implement OAuth 2.0 with Refresh Token rotation.
*   **Requirement:** Session persistence for "Job Site" use cases where connectivity might be intermittent.
*   **User Story Match:** David Thompson (Secure Login).

### 5.2 Responsive Order Management
*   **Logic:** Server-side pagination with client-side fuzzy search (Fuse.js).
*   **Requirement:** Layout must use CSS Grid/Flexbox to adapt from 400px to 1280px width without loss of data density.
*   **User Story Match:** David Thompson (Tablet view).

### 5.3 Shipment Status Filtering
*   **Logic:** Multi-select state filter. API query params: `?status=pending,in-transit`.
*   **Requirement:** Instant UI updates (Optimistic UI) when filters are applied.
*   **User Story Match:** Marcus Chen (Internal inventory scheduling).

### 5.4 Real-Time Tracking Integration
*   **Logic:** Webhook listener from carrier (UPS/FedEx). Frontend polls every 60s or uses WebSockets for active views.
*   **Requirement:** Display "Estimated Time of Arrival" (ETA) and last known GPS coordinates.
*   **User Story Match:** Elena Rodriguez (Where is my order).

### 5.5 PDF Invoice Engine
*   **Logic:** On-demand generation using a headless browser (Puppeteer) or a library like `react-pdf/renderer`.
*   **Requirement:** Stream PDF directly to browser to avoid storing sensitive PII on local storage.
*   **User Story Match:** David Thompson (Immediate tax filing).

---

## 6. API Endpoints (Brief)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/v1/auth/login` | Secure credentials verification. |
| `GET` | `/api/v1/orders` | Fetch list with `?status=` and `?page=` params. |
| `GET` | `/api/v1/shipments/:id/track` | Live coordinates and carrier metadata. |
| `GET` | `/api/v1/orders/:id/invoice` | Generates and returns a PDF blob. |

---

## 7. Data Schema (Core Entities)

```typescript
interface Order {
  id: string;
  customer_id: string;
  items: OrderItem[];
  total_amount: number;
  status: 'pending' | 'shipped' | 'delivered' | 'cancelled';
  created_at: Date;
}

interface Shipment {
  id: string;
  order_id: string;
  tracking_number: string;
  carrier: string;
  current_location: { lat: number; lng: number };
  estimated_delivery: Date;
  milestones: { status: string; timestamp: Date; location: string }[];
}
```

---

## 8. Success Metrics (KPIs)
1.  **Reduced Support Volume:** 25% decrease in "Where is my order?" tickets within 3 months.
2.  **Mobile Adoption:** Over 40% of logins originating from mobile/tablet devices.
3.  **Self-Service Rate:** Percentage of invoices downloaded via portal vs. requested via email.

## Acceptance Criteria
- All features must be fully implemented (no placeholders)
- UI must be responsive and accessible
- Error handling must be comprehensive
- Code must pass TypeScript compilation

---
*Generated by ASLA Product Agent - Iteration 1 - 2026-01-20T09:31:08.234Z*
