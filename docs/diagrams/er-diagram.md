# ER Diagram

This ER diagram describes the main database relationships for Broker Management System.

```mermaid
erDiagram
  USERS ||--o{ AUDIT_LOGS : performs
  USERS ||--o{ DOMAIN_ITEMS : manages
  DOMAIN_ITEMS ||--o{ AUDIT_LOGS : tracks
  USERS {
    uuid id
    string name
    string email
    string role
  }
  DOMAIN_ITEMS {
    uuid id
    string entityName
    json payload
    string status
  }
  AUDIT_LOGS {
    uuid id
    string action
    string entity
    datetime createdAt
  }
```

## Domain Mapping

The data model includes users, roles, audit logs, and domain collections for Broker Properties, Broker Tenants, Broker Leases, Broker Maintenance Tickets, Broker Utility Bills. Key fields include Broker Properties with Broker Property Code, Broker Property Name, Broker Category, Property & Real Estate Management Owner, Broker Property Status, Broker Property Code, Broker Location, Broker Property Type; Broker Tenants with Broker Tenant Code, Broker Tenant Name, Broker Category, Property & Real Estate Management Owner, Broker Tenant Status, Broker Tenant Code, Broker Phone Number, Broker Move-in Date; Broker Leases with Broker Lease Code, Broker Lease Name, Broker Category, Property & Real Estate Management Owner, Broker Lease Status, Broker Lease Number, Broker Start Date, Broker Rent Amount; Broker Maintenance Tickets with Broker MaintenanceTicket Code, Broker MaintenanceTicket Name, Broker Category, Property & Real Estate Management Owner, Broker MaintenanceTicket Status, Broker Ticket Number, Broker Issue Type, Broker Priority; Broker Utility Bills with Broker UtilityBill Code, Broker UtilityBill Name, Broker Category, Property & Real Estate Management Owner, Broker UtilityBill Status, Broker Bill Number, Broker Amount, Broker Payment Status.

## Entity Field Summary

- Broker Properties: Broker Property Code, Broker Property Name, Broker Category, Property & Real Estate Management Owner, Broker Property Status, Broker Property Code, Broker Location, Broker Property Type
- Broker Tenants: Broker Tenant Code, Broker Tenant Name, Broker Category, Property & Real Estate Management Owner, Broker Tenant Status, Broker Tenant Code, Broker Phone Number, Broker Move-in Date
- Broker Leases: Broker Lease Code, Broker Lease Name, Broker Category, Property & Real Estate Management Owner, Broker Lease Status, Broker Lease Number, Broker Start Date, Broker Rent Amount
- Broker Maintenance Tickets: Broker MaintenanceTicket Code, Broker MaintenanceTicket Name, Broker Category, Property & Real Estate Management Owner, Broker MaintenanceTicket Status, Broker Ticket Number, Broker Issue Type, Broker Priority
- Broker Utility Bills: Broker UtilityBill Code, Broker UtilityBill Name, Broker Category, Property & Real Estate Management Owner, Broker UtilityBill Status, Broker Bill Number, Broker Amount, Broker Payment Status
