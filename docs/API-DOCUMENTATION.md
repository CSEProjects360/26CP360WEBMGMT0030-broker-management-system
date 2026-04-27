# API Documentation

The backend exposes REST APIs for Broker Management System. Swagger documentation is available at:

```txt
http://localhost:18080/api/docs
```

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive an access token |

## Common APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/dashboard/stats` | Fetch dashboard statistics |
| GET | `/api/reports/summary` | View report summary |
| GET | `/api/audit-log` | View audit history |

## Domain APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/domain/BrokerProperty` | List Broker Properties |
| POST | `/api/domain/BrokerProperty` | Create Broker Properties entry |
| GET | `/api/domain/BrokerTenant` | List Broker Tenants |
| POST | `/api/domain/BrokerTenant` | Create Broker Tenants entry |
| GET | `/api/domain/BrokerLease` | List Broker Leases |
| POST | `/api/domain/BrokerLease` | Create Broker Leases entry |
| GET | `/api/domain/BrokerMaintenanceTicket` | List Broker Maintenance Tickets |
| POST | `/api/domain/BrokerMaintenanceTicket` | Create Broker Maintenance Tickets entry |
| GET | `/api/domain/BrokerUtilityBill` | List Broker Utility Bills |
| POST | `/api/domain/BrokerUtilityBill` | Create Broker Utility Bills entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```
