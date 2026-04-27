# Presentation Content

## Project

Broker Management System

## Slide 1: Title

Broker Management System

Final Year Major Project using HTML + Tailwind, NestJS, MySQL, Swagger, Docker, and config-driven generation.

## Slide 2: Problem Statement

Manual handling of Broker Properties, Broker Tenants, Broker Leases, Broker Maintenance Tickets, and Broker Utility Bills causes delays, duplicate entries, weak reporting, and poor tracking in the broker domain.

## Slide 3: Objectives

Provide secure login, domain workflows, analytics dashboard, reports, audit history, seed data, documented APIs, and student-ready project material.

## Slide 4: Existing System

Existing work is usually managed using paper registers, spreadsheets, or disconnected tools with limited validation and reporting.

## Slide 5: Proposed System

Broker Management System centralizes Broker Properties, Broker Tenants, Broker Leases, Broker Maintenance Tickets, and Broker Utility Bills in one web application with a frontend dashboard, backend REST API, and MySQL storage.

## Slide 6: Technology Stack

Frontend: HTML + Tailwind
Backend: NestJS
Database: MySQL
API Docs: Swagger
Runtime: Docker Compose

## Slide 7: System Architecture

Browser frontend communicates with the NestJS API. The API validates requests, applies authentication, stores data in MySQL, and exposes Swagger documentation.

## Slide 8: Modules

- Dashboard
- Broker Properties
- Broker Tenants
- Broker Leases
- Broker Maintenance Tickets
- Broker Utility Bills
- Assign Tenant
- Renew Lease
- Resolve Complaint
- Reports
- Audit Trail

## Slide 9: Database Design

The data model includes users, roles, audit logs, and domain collections for Broker Properties, Broker Tenants, Broker Leases, Broker Maintenance Tickets, Broker Utility Bills. Key fields include Broker Properties with Broker Property Code, Broker Property Name, Broker Category, Property & Real Estate Management Owner, Broker Property Status, Broker Property Code, Broker Location, Broker Property Type; Broker Tenants with Broker Tenant Code, Broker Tenant Name, Broker Category, Property & Real Estate Management Owner, Broker Tenant Status, Broker Tenant Code, Broker Phone Number, Broker Move-in Date; Broker Leases with Broker Lease Code, Broker Lease Name, Broker Category, Property & Real Estate Management Owner, Broker Lease Status, Broker Lease Number, Broker Start Date, Broker Rent Amount; Broker Maintenance Tickets with Broker MaintenanceTicket Code, Broker MaintenanceTicket Name, Broker Category, Property & Real Estate Management Owner, Broker MaintenanceTicket Status, Broker Ticket Number, Broker Issue Type, Broker Priority; Broker Utility Bills with Broker UtilityBill Code, Broker UtilityBill Name, Broker Category, Property & Real Estate Management Owner, Broker UtilityBill Status, Broker Bill Number, Broker Amount, Broker Payment Status.

## Slide 10: Screenshots Placeholder

Use screenshots from docs/screenshots: login page, dashboard, management pages, reports, audit log, and Swagger.

## Slide 11: Testing

Testing includes backend build, frontend build, Docker config, migration, seed, health endpoint, Swagger endpoint, login API, CRUD smoke test, browser smoke test, screenshots, and uniqueness validation.

## Slide 12: Future Scope

- Assign Tenant: Assign Tenant for broker management with clear steps, ownership, and audit-ready status updates.
- Renew Lease: Renew Lease for broker management with clear steps, ownership, and audit-ready status updates.
- Resolve Complaint: Resolve Complaint for broker management with clear steps, ownership, and audit-ready status updates.
- PDF/Excel export
- role-based permissions
- email/SMS notifications
- advanced analytics

## Slide 13: Conclusion

Broker Management System is major-project ready because it includes working code, workflows, analytics scope, seed data, Docker setup, validation, browser testing, screenshots, config-driven project material, and complete submission documentation.
