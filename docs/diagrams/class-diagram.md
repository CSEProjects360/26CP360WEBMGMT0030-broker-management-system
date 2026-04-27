# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class BrokerProperty {
    +propertyCode
    +name
    +category
    +ownerName
    +status
    +propertyCode
  }
  class BrokerTenant {
    +tenantCode
    +name
    +category
    +ownerName
    +status
    +tenantCode
  }
  class BrokerLease {
    +leaseCode
    +name
    +category
    +ownerName
    +status
    +leaseNo
  }
  class BrokerMaintenanceTicket {
    +maintenanceTicketCode
    +name
    +category
    +ownerName
    +status
    +ticketNo
  }
  class BrokerUtilityBill {
    +utilityBillCode
    +name
    +category
    +ownerName
    +status
    +billNo
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  BrokerProperty --> BrokerTenant
  BrokerProperty --> BrokerLease
  BrokerProperty --> BrokerMaintenanceTicket
  BrokerProperty --> BrokerUtilityBill
  User --> AuditLog
```
