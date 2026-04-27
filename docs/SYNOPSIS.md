# Synopsis

## Project Title

Broker Management System

## Project Category

Management

## Synopsis

Broker Management System is a web-based management system designed to help users manage Broker Properties, Broker Tenants, Broker Leases, Broker Maintenance Tickets, and Broker Utility Bills through a secure dashboard, structured CRUD workflows, reports, and audit history.

The project uses the Student Project Factory management template and adapts it for the broker domain. It includes domain-specific modules, sample seed data, dashboard statistics, API documentation, and demo credentials so students can run and explain the project confidently.

## Main Features

- Assign Tenant: Assign Tenant for broker management with clear steps, ownership, and audit-ready status updates.
- Renew Lease: Renew Lease for broker management with clear steps, ownership, and audit-ready status updates.
- Resolve Complaint: Resolve Complaint for broker management with clear steps, ownership, and audit-ready status updates.

## Main Modules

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

## Technology Stack

- Frontend: HTML + Tailwind
- Backend: NestJS
- Database: MySQL
- API Docs: Swagger
- Runtime: Docker Compose

## Domain Entities

- Broker Properties: Broker Property Code, Broker Property Name, Broker Category, Property & Real Estate Management Owner, Broker Property Status, Broker Property Code, Broker Location, Broker Property Type
- Broker Tenants: Broker Tenant Code, Broker Tenant Name, Broker Category, Property & Real Estate Management Owner, Broker Tenant Status, Broker Tenant Code, Broker Phone Number, Broker Move-in Date
- Broker Leases: Broker Lease Code, Broker Lease Name, Broker Category, Property & Real Estate Management Owner, Broker Lease Status, Broker Lease Number, Broker Start Date, Broker Rent Amount
- Broker Maintenance Tickets: Broker MaintenanceTicket Code, Broker MaintenanceTicket Name, Broker Category, Property & Real Estate Management Owner, Broker MaintenanceTicket Status, Broker Ticket Number, Broker Issue Type, Broker Priority
- Broker Utility Bills: Broker UtilityBill Code, Broker UtilityBill Name, Broker Category, Property & Real Estate Management Owner, Broker UtilityBill Status, Broker Bill Number, Broker Amount, Broker Payment Status

## Domain Workflows

- Assign Tenant: Select Property -> Verify Tenant -> Create Lease -> Collect Deposit
- Renew Lease: Open Lease -> Update Terms -> Approve Renewal -> Notify Tenant
- Resolve Complaint: Open Ticket -> Assign Staff -> Update Work Status -> Close Ticket

## Demo Access

```txt
Email: admin@example.com
Password: Admin@123
```
