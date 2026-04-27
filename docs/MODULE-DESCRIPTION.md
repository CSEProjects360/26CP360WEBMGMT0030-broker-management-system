# Module Description

Broker Management System is divided into modules so each part of the system has a clear responsibility.

## Core Modules

- Dashboard: Shows Broker Properties, Broker Tenants, Broker Leases, Broker Maintenance Tickets, and Broker Utility Bills statistics, insight panels, and domain workflow status.
- Broker Properties: Manages broker properties with broker property code, broker property name, broker category, property & real estate management owner, broker property status, broker property code, broker location, broker property type.
- Broker Tenants: Manages broker tenants with broker tenant code, broker tenant name, broker category, property & real estate management owner, broker tenant status, broker tenant code, broker phone number, broker move-in date.
- Broker Leases: Manages broker leases with broker lease code, broker lease name, broker category, property & real estate management owner, broker lease status, broker lease number, broker start date, broker rent amount.
- Broker Maintenance Tickets: Manages broker maintenance tickets with broker maintenanceticket code, broker maintenanceticket name, broker category, property & real estate management owner, broker maintenanceticket status, broker ticket number, broker issue type, broker priority.
- Broker Utility Bills: Manages broker utility bills with broker utilitybill code, broker utilitybill name, broker category, property & real estate management owner, broker utilitybill status, broker bill number, broker amount, broker payment status.
- Assign Tenant: Supports workflow steps such as Select Property, Verify Tenant, Create Lease, Collect Deposit.
- Renew Lease: Supports workflow steps such as Open Lease, Update Terms, Approve Renewal, Notify Tenant.
- Resolve Complaint: Supports workflow steps such as Open Ticket, Assign Staff, Update Work Status, Close Ticket.
- Reports: Provides summary views for Broker Properties, Broker Tenants, Broker Leases, Broker Maintenance Tickets, and Broker Utility Bills and configured workflows.
- Audit Trail: Tracks important actions performed in the system.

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

## Dashboard Statistics

- Total Properties
- Active Tenants
- Open Tickets
- Pending Bills

## Unique Domain Features

- Assign Tenant: Assign Tenant for broker management with clear steps, ownership, and audit-ready status updates.
- Renew Lease: Renew Lease for broker management with clear steps, ownership, and audit-ready status updates.
- Resolve Complaint: Resolve Complaint for broker management with clear steps, ownership, and audit-ready status updates.

## Seed Data Theme

- Primary Data: domain records with code, title, description, and status
- People / Owners: staff users and administrators
- Workflows: Assign Tenant, Renew Lease, Resolve Complaint
