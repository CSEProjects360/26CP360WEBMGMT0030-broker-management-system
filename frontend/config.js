window.PROJECT_CONFIG = {
  "projectName": "broker-management-system",
  "displayName": "Broker Management",
  "shortDescription": "Broker Management for property & real estate workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready broker management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "Property Admin",
    "Broker",
    "Tenant Manager",
    "Maintenance Staff"
  ],
  "useCases": [
    "Manage broker properties for Broker Management",
    "Track broker tenants and operational ownership",
    "Run assign tenant workflow",
    "Generate broker reports and audit history"
  ],
  "projectCategory": "web",
  "projectCategoryName": "Web Application",
  "category": "Management",
  "layoutVariant": "sidebar-ops",
  "visualIdentity": {
    "icon": "Building2",
    "heroTitle": "Broker Management Workspace",
    "heroSubtitle": "Broker Management workspace for broker properties, broker tenants, broker leases, broker maintenance tickets, guided workflows, reports, and audit history.",
    "vectorTitle": "Broker Management vector dashboard",
    "vectorMotifs": [
      "Broker Properties",
      "Broker Tenants",
      "Broker Leases",
      "Broker Maintenance Tickets",
      "Broker Utility Bills"
    ],
    "badge": "Real Estate Major Project",
    "vectorStyle": "property-vector"
  },
  "sidebarGroups": [
    {
      "group": "Property Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "Building2",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "Broker Properties",
          "icon": "Building2",
          "route": "/broker-properties",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "Broker Tenants",
          "icon": "Users",
          "route": "/broker-tenants",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "Broker Leases",
          "icon": "FileSignature",
          "route": "/broker-leases",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "Broker Maintenance Tickets",
          "icon": "Wrench",
          "route": "/broker-maintenance-tickets",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "Broker Utility Bills",
          "icon": "ReceiptText",
          "route": "/broker-utility-bills",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Assign Tenant",
          "icon": "Wrench",
          "route": "/broker-workflows/assign-tenant",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Renew Lease",
          "icon": "Wrench",
          "route": "/broker-workflows/renew-lease",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Resolve Complaint",
          "icon": "Wrench",
          "route": "/broker-workflows/resolve-complaint",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "MapPinned",
          "route": "/reports",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 10
        },
        {
          "label": "Audit Trail",
          "icon": "History",
          "route": "/audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 11
        }
      ]
    }
  ],
  "entities": [
    {
      "name": "BrokerProperty",
      "plural": "Broker Properties",
      "route": "/broker-properties",
      "icon": "Building2",
      "fields": [
        {
          "name": "propertyCode",
          "label": "Broker Property Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Broker Property Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Broker Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Broker Property Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "propertyCode",
          "label": "Broker Property Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "location",
          "label": "Broker Location",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "propertyType",
          "label": "Broker Property Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Broker Properties",
        "createAction": "Add Broker Property",
        "intro": "Broker Management uses broker properties to handle broker operations with domain-specific tracking.",
        "searchPlaceholder": "Search broker properties by code, name, category, owner, or status...",
        "emptyState": "No broker properties have been added yet.",
        "successMessage": "Broker Property saved successfully.",
        "validationMessage": "Please enter valid broker properties details."
      },
      "seed": [
        {
          "propertyCode": "BP-2026-0001",
          "name": "Aarav Sharma",
          "category": "Broker Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "location": "Pune",
          "propertyType": "Broker Operations",
          "title": "Broker Lease Renewal"
        },
        {
          "propertyCode": "BP-2026-0002",
          "name": "Diya Patel",
          "category": "Broker Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "location": "Mumbai",
          "propertyType": "Broker Service",
          "title": "Broker Maintenance Ticket"
        },
        {
          "propertyCode": "BP-2026-0003",
          "name": "Rohan Mehta",
          "category": "Broker Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "location": "Bengaluru",
          "propertyType": "Broker Review",
          "title": "Broker Visitor Entry"
        },
        {
          "propertyCode": "BP-2026-0004",
          "name": "Ananya Rao",
          "category": "Broker Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "location": "Hyderabad",
          "propertyType": "Broker Support",
          "title": "Broker Apartment Unit"
        },
        {
          "propertyCode": "BP-2026-0005",
          "name": "Kabir Singh",
          "category": "Broker Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "location": "Ahmedabad",
          "propertyType": "Broker Operations",
          "title": "Broker Lease Renewal"
        },
        {
          "propertyCode": "BP-2026-0006",
          "name": "Isha Nair",
          "category": "Broker Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "location": "Jaipur",
          "propertyType": "Broker Service",
          "title": "Broker Maintenance Ticket"
        },
        {
          "propertyCode": "BP-2026-0007",
          "name": "Arjun Verma",
          "category": "Broker Review",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "location": "Chennai",
          "propertyType": "Broker Review",
          "title": "Broker Visitor Entry"
        },
        {
          "propertyCode": "BP-2026-0008",
          "name": "Meera Iyer",
          "category": "Broker Support",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "location": "Kochi",
          "propertyType": "Broker Support",
          "title": "Broker Apartment Unit"
        },
        {
          "propertyCode": "BP-2026-0009",
          "name": "Vivaan Joshi",
          "category": "Broker Operations",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "location": "Indore",
          "propertyType": "Broker Operations",
          "title": "Broker Lease Renewal"
        },
        {
          "propertyCode": "BP-2026-0010",
          "name": "Sara Khan",
          "category": "Broker Service",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "location": "Lucknow",
          "propertyType": "Broker Service",
          "title": "Broker Maintenance Ticket"
        }
      ]
    },
    {
      "name": "BrokerTenant",
      "plural": "Broker Tenants",
      "route": "/broker-tenants",
      "icon": "Users",
      "fields": [
        {
          "name": "tenantCode",
          "label": "Broker Tenant Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Broker Tenant Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Broker Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Broker Tenant Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "tenantCode",
          "label": "Broker Tenant Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "phone",
          "label": "Broker Phone Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "moveInDate",
          "label": "Broker Move-in Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Broker Tenants",
        "createAction": "Manage Broker Tenant",
        "intro": "Broker Management uses broker tenants to handle broker operations with domain-specific tracking.",
        "searchPlaceholder": "Search broker tenants by code, name, category, owner, or status...",
        "emptyState": "No broker tenants have been added yet.",
        "successMessage": "Broker Tenant saved successfully.",
        "validationMessage": "Please enter valid broker tenants details."
      },
      "seed": [
        {
          "tenantCode": "BT-2026-0001",
          "name": "Aarav Sharma",
          "category": "Broker Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "phone": "+91 9800000000",
          "moveInDate": "2026-05-01",
          "title": "Broker Lease Renewal"
        },
        {
          "tenantCode": "BT-2026-0002",
          "name": "Diya Patel",
          "category": "Broker Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "phone": "+91 9800013791",
          "moveInDate": "2026-05-02",
          "title": "Broker Maintenance Ticket"
        },
        {
          "tenantCode": "BT-2026-0003",
          "name": "Rohan Mehta",
          "category": "Broker Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "phone": "+91 9800027582",
          "moveInDate": "2026-05-03",
          "title": "Broker Visitor Entry"
        },
        {
          "tenantCode": "BT-2026-0004",
          "name": "Ananya Rao",
          "category": "Broker Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "phone": "+91 9800041373",
          "moveInDate": "2026-05-04",
          "title": "Broker Apartment Unit"
        },
        {
          "tenantCode": "BT-2026-0005",
          "name": "Kabir Singh",
          "category": "Broker Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "phone": "+91 9800055164",
          "moveInDate": "2026-05-05",
          "title": "Broker Lease Renewal"
        },
        {
          "tenantCode": "BT-2026-0006",
          "name": "Isha Nair",
          "category": "Broker Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "phone": "+91 9800068955",
          "moveInDate": "2026-05-06",
          "title": "Broker Maintenance Ticket"
        }
      ]
    },
    {
      "name": "BrokerLease",
      "plural": "Broker Leases",
      "route": "/broker-leases",
      "icon": "FileSignature",
      "fields": [
        {
          "name": "leaseCode",
          "label": "Broker Lease Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Broker Lease Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Broker Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Broker Lease Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "leaseNo",
          "label": "Broker Lease Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "startDate",
          "label": "Broker Start Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "rentAmount",
          "label": "Broker Rent Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Broker Leases",
        "createAction": "Manage Broker Lease",
        "intro": "Broker Management uses broker leases to handle broker operations with domain-specific tracking.",
        "searchPlaceholder": "Search broker leases by code, name, category, owner, or status...",
        "emptyState": "No broker leases have been added yet.",
        "successMessage": "Broker Lease saved successfully.",
        "validationMessage": "Please enter valid broker leases details."
      },
      "seed": [
        {
          "leaseCode": "BL-2026-0001",
          "name": "Aarav Sharma",
          "category": "Broker Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "leaseNo": "BL-2026-0001",
          "startDate": "2026-05-01",
          "rentAmount": 1250,
          "title": "Broker Lease Renewal"
        },
        {
          "leaseCode": "BL-2026-0002",
          "name": "Diya Patel",
          "category": "Broker Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "leaseNo": "BL-2026-0002",
          "startDate": "2026-05-02",
          "rentAmount": 2500,
          "title": "Broker Maintenance Ticket"
        },
        {
          "leaseCode": "BL-2026-0003",
          "name": "Rohan Mehta",
          "category": "Broker Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "leaseNo": "BL-2026-0003",
          "startDate": "2026-05-03",
          "rentAmount": 3750,
          "title": "Broker Visitor Entry"
        },
        {
          "leaseCode": "BL-2026-0004",
          "name": "Ananya Rao",
          "category": "Broker Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "leaseNo": "BL-2026-0004",
          "startDate": "2026-05-04",
          "rentAmount": 5000,
          "title": "Broker Apartment Unit"
        },
        {
          "leaseCode": "BL-2026-0005",
          "name": "Kabir Singh",
          "category": "Broker Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "leaseNo": "BL-2026-0005",
          "startDate": "2026-05-05",
          "rentAmount": 6250,
          "title": "Broker Lease Renewal"
        },
        {
          "leaseCode": "BL-2026-0006",
          "name": "Isha Nair",
          "category": "Broker Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "leaseNo": "BL-2026-0006",
          "startDate": "2026-05-06",
          "rentAmount": 7500,
          "title": "Broker Maintenance Ticket"
        }
      ]
    },
    {
      "name": "BrokerMaintenanceTicket",
      "plural": "Broker Maintenance Tickets",
      "route": "/broker-maintenance-tickets",
      "icon": "Wrench",
      "fields": [
        {
          "name": "maintenanceTicketCode",
          "label": "Broker MaintenanceTicket Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Broker MaintenanceTicket Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Broker Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Broker MaintenanceTicket Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "ticketNo",
          "label": "Broker Ticket Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "issueType",
          "label": "Broker Issue Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "priority",
          "label": "Broker Priority",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Broker Maintenance Tickets",
        "createAction": "Manage Broker MaintenanceTicket",
        "intro": "Broker Management uses broker maintenance tickets to handle broker operations with domain-specific tracking.",
        "searchPlaceholder": "Search broker maintenance tickets by code, name, category, owner, or status...",
        "emptyState": "No broker maintenance tickets have been added yet.",
        "successMessage": "Broker Maintenance Ticket saved successfully.",
        "validationMessage": "Please enter valid broker maintenance tickets details."
      },
      "seed": [
        {
          "maintenanceTicketCode": "BMT-2026-0001",
          "name": "Aarav Sharma",
          "category": "Broker Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "ticketNo": "BMT-2026-0001",
          "issueType": "Broker Operations",
          "priority": "High",
          "title": "Broker Lease Renewal"
        },
        {
          "maintenanceTicketCode": "BMT-2026-0002",
          "name": "Diya Patel",
          "category": "Broker Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "ticketNo": "BMT-2026-0002",
          "issueType": "Broker Service",
          "priority": "Medium",
          "title": "Broker Maintenance Ticket"
        },
        {
          "maintenanceTicketCode": "BMT-2026-0003",
          "name": "Rohan Mehta",
          "category": "Broker Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "ticketNo": "BMT-2026-0003",
          "issueType": "Broker Review",
          "priority": "Low",
          "title": "Broker Visitor Entry"
        },
        {
          "maintenanceTicketCode": "BMT-2026-0004",
          "name": "Ananya Rao",
          "category": "Broker Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "ticketNo": "BMT-2026-0004",
          "issueType": "Broker Support",
          "priority": "Critical",
          "title": "Broker Apartment Unit"
        },
        {
          "maintenanceTicketCode": "BMT-2026-0005",
          "name": "Kabir Singh",
          "category": "Broker Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "ticketNo": "BMT-2026-0005",
          "issueType": "Broker Operations",
          "priority": "High",
          "title": "Broker Lease Renewal"
        },
        {
          "maintenanceTicketCode": "BMT-2026-0006",
          "name": "Isha Nair",
          "category": "Broker Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "ticketNo": "BMT-2026-0006",
          "issueType": "Broker Service",
          "priority": "Medium",
          "title": "Broker Maintenance Ticket"
        }
      ]
    },
    {
      "name": "BrokerUtilityBill",
      "plural": "Broker Utility Bills",
      "route": "/broker-utility-bills",
      "icon": "ReceiptText",
      "fields": [
        {
          "name": "utilityBillCode",
          "label": "Broker UtilityBill Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Broker UtilityBill Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Broker Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Broker UtilityBill Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "billNo",
          "label": "Broker Bill Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Broker Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Broker Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Broker Utility Bills",
        "createAction": "Manage Broker UtilityBill",
        "intro": "Broker Management uses broker utility bills to handle broker operations with domain-specific tracking.",
        "searchPlaceholder": "Search broker utility bills by code, name, category, owner, or status...",
        "emptyState": "No broker utility bills have been added yet.",
        "successMessage": "Broker Utility Bill saved successfully.",
        "validationMessage": "Please enter valid broker utility bills details."
      },
      "seed": [
        {
          "utilityBillCode": "BUB-2026-0001",
          "name": "Aarav Sharma",
          "category": "Broker Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "billNo": "BUB-2026-0001",
          "amount": 1250,
          "paymentStatus": "Active",
          "title": "Broker Lease Renewal"
        },
        {
          "utilityBillCode": "BUB-2026-0002",
          "name": "Diya Patel",
          "category": "Broker Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "billNo": "BUB-2026-0002",
          "amount": 2500,
          "paymentStatus": "Pending Review",
          "title": "Broker Maintenance Ticket"
        },
        {
          "utilityBillCode": "BUB-2026-0003",
          "name": "Rohan Mehta",
          "category": "Broker Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "billNo": "BUB-2026-0003",
          "amount": 3750,
          "paymentStatus": "Approved",
          "title": "Broker Visitor Entry"
        },
        {
          "utilityBillCode": "BUB-2026-0004",
          "name": "Ananya Rao",
          "category": "Broker Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "billNo": "BUB-2026-0004",
          "amount": 5000,
          "paymentStatus": "In Progress",
          "title": "Broker Apartment Unit"
        },
        {
          "utilityBillCode": "BUB-2026-0005",
          "name": "Kabir Singh",
          "category": "Broker Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "billNo": "BUB-2026-0005",
          "amount": 6250,
          "paymentStatus": "Closed",
          "title": "Broker Lease Renewal"
        },
        {
          "utilityBillCode": "BUB-2026-0006",
          "name": "Isha Nair",
          "category": "Broker Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "billNo": "BUB-2026-0006",
          "amount": 7500,
          "paymentStatus": "Escalated",
          "title": "Broker Maintenance Ticket"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "AssignTenant",
      "label": "Assign Tenant",
      "description": "Assign Tenant for broker management with clear steps, ownership, and audit-ready status updates.",
      "route": "/broker-workflows/assign-tenant",
      "steps": [
        "Select Property",
        "Verify Tenant",
        "Create Lease",
        "Collect Deposit"
      ],
      "actions": [
        "Select Property",
        "Verify Tenant",
        "Create Lease",
        "Collect Deposit"
      ],
      "serviceMethod": "assignTenant",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "RenewLease",
      "label": "Renew Lease",
      "description": "Renew Lease for broker management with clear steps, ownership, and audit-ready status updates.",
      "route": "/broker-workflows/renew-lease",
      "steps": [
        "Open Lease",
        "Update Terms",
        "Approve Renewal",
        "Notify Tenant"
      ],
      "actions": [
        "Open Lease",
        "Update Terms",
        "Approve Renewal",
        "Notify Tenant"
      ],
      "serviceMethod": "renewLease",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "ResolveComplaint",
      "label": "Resolve Complaint",
      "description": "Resolve Complaint for broker management with clear steps, ownership, and audit-ready status updates.",
      "route": "/broker-workflows/resolve-complaint",
      "steps": [
        "Open Ticket",
        "Assign Staff",
        "Update Work Status",
        "Close Ticket"
      ],
      "actions": [
        "Open Ticket",
        "Assign Staff",
        "Update Work Status",
        "Close Ticket"
      ],
      "serviceMethod": "resolveComplaint",
      "pluginHook": "generateWorkflowActions"
    }
  ],
  "pluginHooks": [
    "beforeCreateEntity",
    "afterCreateEntity",
    "calculateDerivedFields",
    "generateWorkflowActions",
    "seedDomainData"
  ],
  "theme": {
    "accent": "property-broker",
    "sidebarTitle": "Broker Management for property & real estate workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "broker-management-system",
    "displayName": "Broker Management",
    "domain": "property-broker",
    "designTemplateId": "property-sidebar-ops",
    "designTemplateName": "Broker Management Sidebar Ops",
    "style": "property-major-project",
    "styleDescription": "Broker Management layout with property-vector visuals and domain-specific controls.",
    "colors": {
      "primary": "#0f766e",
      "accent": "#a16207",
      "background": "#f0fdfa",
      "surface": "#ffffff",
      "muted": "#ccfbf1",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "property-vector",
    "vectorFamily": "property-broker",
    "illustration": {
      "title": "Broker Management visual",
      "motifs": [
        "Broker Properties",
        "Broker Tenants",
        "Broker Leases",
        "Broker Maintenance Tickets"
      ]
    },
    "sidebarVariant": "sidebar-ops",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "sidebar-ops"
    }
  },
  "dashboardTitle": "Broker Management Command Center",
  "dashboardIntro": "Broker Management shows broker properties, broker tenants, broker leases, broker maintenance tickets, workflows, alerts, and reports.",
  "workflowPanelTitle": "Broker Management Workflow Board",
  "tableSearchPlaceholder": "Search broker properties, broker tenants, broker leases...",
  "emptyState": "No broker properties found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "Building2",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/broker-properties",
      "label": "Broker Properties",
      "icon": "Building2",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/broker-tenants",
      "label": "Broker Tenants",
      "icon": "Users",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/broker-leases",
      "label": "Broker Leases",
      "icon": "FileSignature",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/broker-maintenance-tickets",
      "label": "Broker Maintenance Tickets",
      "icon": "Wrench",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/broker-utility-bills",
      "label": "Broker Utility Bills",
      "icon": "ReceiptText",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/broker-workflows/assign-tenant",
      "label": "Assign Tenant",
      "icon": "Wrench",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/broker-workflows/renew-lease",
      "label": "Renew Lease",
      "icon": "Wrench",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/broker-workflows/resolve-complaint",
      "label": "Resolve Complaint",
      "icon": "Wrench",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "MapPinned",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:BrokerProperty",
      "title": "Total Properties",
      "helper": "count metric from BrokerProperty",
      "sourceEntity": "BrokerProperty",
      "metric": "count",
      "value": "36"
    },
    {
      "key": "domain:BrokerTenant",
      "title": "Active Tenants",
      "helper": "pendingCount metric from BrokerTenant",
      "sourceEntity": "BrokerTenant",
      "metric": "pendingCount",
      "value": "13"
    },
    {
      "key": "domain:BrokerLease",
      "title": "Open Tickets",
      "helper": "sumValue metric from BrokerLease",
      "sourceEntity": "BrokerLease",
      "metric": "sumValue",
      "value": "32"
    },
    {
      "key": "domain:BrokerMaintenanceTicket",
      "title": "Pending Bills",
      "helper": "todayCount metric from BrokerMaintenanceTicket",
      "sourceEntity": "BrokerMaintenanceTicket",
      "metric": "todayCount",
      "value": "21"
    }
  ],
  "domainModules": [
    {
      "title": "Broker Properties",
      "description": "Broker Properties module with Broker Property Code, Broker Property Name, Broker Category, Property & Real Estate Management Owner.",
      "metric": "39",
      "tone": "blue"
    },
    {
      "title": "Broker Tenants",
      "description": "Broker Tenants module with Broker Tenant Code, Broker Tenant Name, Broker Category, Property & Real Estate Management Owner.",
      "metric": "28",
      "tone": "emerald"
    },
    {
      "title": "Broker Leases",
      "description": "Broker Leases module with Broker Lease Code, Broker Lease Name, Broker Category, Property & Real Estate Management Owner.",
      "metric": "38",
      "tone": "amber"
    },
    {
      "title": "Broker Maintenance Tickets",
      "description": "Broker Maintenance Tickets module with Broker MaintenanceTicket Code, Broker MaintenanceTicket Name, Broker Category, Property & Real Estate Management Owner.",
      "metric": "39",
      "tone": "rose"
    },
    {
      "title": "Broker Utility Bills",
      "description": "Broker Utility Bills module with Broker UtilityBill Code, Broker UtilityBill Name, Broker Category, Property & Real Estate Management Owner.",
      "metric": "37",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Select Property",
    "Verify Tenant",
    "Create Lease",
    "Collect Deposit"
  ],
  "quickActions": [
    "Assign Tenant",
    "Renew Lease",
    "Resolve Complaint"
  ],
  "insightPanels": [
    {
      "title": "Assign Tenant",
      "value": "13",
      "description": "Assign Tenant for broker management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Renew Lease",
      "value": "20",
      "description": "Renew Lease for broker management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Resolve Complaint",
      "value": "15",
      "description": "Resolve Complaint for broker management with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "propertyCode",
      "label": "Broker Property Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "Broker Property Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "Broker Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "Property & Real Estate Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "Broker Property Status",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending Review",
        "Approved",
        "Closed"
      ]
    },
    {
      "name": "propertyCode",
      "label": "Broker Property Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "location",
      "label": "Broker Location",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "propertyType",
      "label": "Broker Property Type",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending",
        "Approved",
        "Closed"
      ]
    }
  ],
  "recordPage": {
    "entityName": "BrokerProperty",
    "title": "Broker Properties",
    "route": "/broker-properties",
    "createAction": "Add Broker Property",
    "intro": "Broker Management uses broker properties to handle broker operations with domain-specific tracking.",
    "searchPlaceholder": "Search broker properties by code, name, category, owner, or status...",
    "emptyState": "No broker properties have been added yet.",
    "fields": [
      {
        "name": "propertyCode",
        "label": "Broker Property Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Broker Property Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Broker Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Property & Real Estate Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Broker Property Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "propertyCode",
        "label": "Broker Property Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "location",
        "label": "Broker Location",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "propertyType",
        "label": "Broker Property Type",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending",
          "Approved",
          "Closed"
        ]
      }
    ],
    "columns": [
      {
        "key": "propertyCode",
        "label": "Broker Property Code"
      },
      {
        "key": "name",
        "label": "Broker Property Name"
      },
      {
        "key": "category",
        "label": "Broker Category"
      },
      {
        "key": "ownerName",
        "label": "Property & Real Estate Management Owner"
      },
      {
        "key": "status",
        "label": "Broker Property Status"
      },
      {
        "key": "propertyCode",
        "label": "Broker Property Code"
      },
      {
        "key": "location",
        "label": "Broker Location"
      },
      {
        "key": "propertyType",
        "label": "Broker Property Type"
      }
    ]
  },
  "transactionPage": {
    "entityName": "BrokerTenant",
    "title": "Broker Tenants",
    "route": "/broker-tenants",
    "createAction": "Manage Broker Tenant",
    "intro": "Broker Management uses broker tenants to handle broker operations with domain-specific tracking.",
    "searchPlaceholder": "Search broker tenants by code, name, category, owner, or status...",
    "emptyState": "No broker tenants have been added yet.",
    "fields": [
      {
        "name": "tenantCode",
        "label": "Broker Tenant Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Broker Tenant Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Broker Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Property & Real Estate Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Broker Tenant Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "tenantCode",
        "label": "Broker Tenant Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "phone",
        "label": "Broker Phone Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "moveInDate",
        "label": "Broker Move-in Date",
        "type": "date",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "tenantCode",
        "label": "Broker Tenant Code"
      },
      {
        "key": "name",
        "label": "Broker Tenant Name"
      },
      {
        "key": "category",
        "label": "Broker Category"
      },
      {
        "key": "ownerName",
        "label": "Property & Real Estate Management Owner"
      },
      {
        "key": "status",
        "label": "Broker Tenant Status"
      },
      {
        "key": "tenantCode",
        "label": "Broker Tenant Code"
      },
      {
        "key": "phone",
        "label": "Broker Phone Number"
      },
      {
        "key": "moveInDate",
        "label": "Broker Move-in Date"
      }
    ]
  },
  "entityPages": {
    "BrokerProperty": {
      "entityName": "BrokerProperty",
      "title": "Broker Properties",
      "route": "/broker-properties",
      "createAction": "Add Broker Property",
      "intro": "Broker Management uses broker properties to handle broker operations with domain-specific tracking.",
      "searchPlaceholder": "Search broker properties by code, name, category, owner, or status...",
      "emptyState": "No broker properties have been added yet.",
      "fields": [
        {
          "name": "propertyCode",
          "label": "Broker Property Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Broker Property Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Broker Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Broker Property Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "propertyCode",
          "label": "Broker Property Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "location",
          "label": "Broker Location",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "propertyType",
          "label": "Broker Property Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "propertyCode",
          "label": "Broker Property Code"
        },
        {
          "key": "name",
          "label": "Broker Property Name"
        },
        {
          "key": "category",
          "label": "Broker Category"
        },
        {
          "key": "ownerName",
          "label": "Property & Real Estate Management Owner"
        },
        {
          "key": "status",
          "label": "Broker Property Status"
        },
        {
          "key": "propertyCode",
          "label": "Broker Property Code"
        },
        {
          "key": "location",
          "label": "Broker Location"
        },
        {
          "key": "propertyType",
          "label": "Broker Property Type"
        }
      ]
    },
    "BrokerTenant": {
      "entityName": "BrokerTenant",
      "title": "Broker Tenants",
      "route": "/broker-tenants",
      "createAction": "Manage Broker Tenant",
      "intro": "Broker Management uses broker tenants to handle broker operations with domain-specific tracking.",
      "searchPlaceholder": "Search broker tenants by code, name, category, owner, or status...",
      "emptyState": "No broker tenants have been added yet.",
      "fields": [
        {
          "name": "tenantCode",
          "label": "Broker Tenant Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Broker Tenant Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Broker Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Broker Tenant Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "tenantCode",
          "label": "Broker Tenant Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "phone",
          "label": "Broker Phone Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "moveInDate",
          "label": "Broker Move-in Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "tenantCode",
          "label": "Broker Tenant Code"
        },
        {
          "key": "name",
          "label": "Broker Tenant Name"
        },
        {
          "key": "category",
          "label": "Broker Category"
        },
        {
          "key": "ownerName",
          "label": "Property & Real Estate Management Owner"
        },
        {
          "key": "status",
          "label": "Broker Tenant Status"
        },
        {
          "key": "tenantCode",
          "label": "Broker Tenant Code"
        },
        {
          "key": "phone",
          "label": "Broker Phone Number"
        },
        {
          "key": "moveInDate",
          "label": "Broker Move-in Date"
        }
      ]
    },
    "BrokerLease": {
      "entityName": "BrokerLease",
      "title": "Broker Leases",
      "route": "/broker-leases",
      "createAction": "Manage Broker Lease",
      "intro": "Broker Management uses broker leases to handle broker operations with domain-specific tracking.",
      "searchPlaceholder": "Search broker leases by code, name, category, owner, or status...",
      "emptyState": "No broker leases have been added yet.",
      "fields": [
        {
          "name": "leaseCode",
          "label": "Broker Lease Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Broker Lease Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Broker Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Broker Lease Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "leaseNo",
          "label": "Broker Lease Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "startDate",
          "label": "Broker Start Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "rentAmount",
          "label": "Broker Rent Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "leaseCode",
          "label": "Broker Lease Code"
        },
        {
          "key": "name",
          "label": "Broker Lease Name"
        },
        {
          "key": "category",
          "label": "Broker Category"
        },
        {
          "key": "ownerName",
          "label": "Property & Real Estate Management Owner"
        },
        {
          "key": "status",
          "label": "Broker Lease Status"
        },
        {
          "key": "leaseNo",
          "label": "Broker Lease Number"
        },
        {
          "key": "startDate",
          "label": "Broker Start Date"
        },
        {
          "key": "rentAmount",
          "label": "Broker Rent Amount"
        }
      ]
    },
    "BrokerMaintenanceTicket": {
      "entityName": "BrokerMaintenanceTicket",
      "title": "Broker Maintenance Tickets",
      "route": "/broker-maintenance-tickets",
      "createAction": "Manage Broker MaintenanceTicket",
      "intro": "Broker Management uses broker maintenance tickets to handle broker operations with domain-specific tracking.",
      "searchPlaceholder": "Search broker maintenance tickets by code, name, category, owner, or status...",
      "emptyState": "No broker maintenance tickets have been added yet.",
      "fields": [
        {
          "name": "maintenanceTicketCode",
          "label": "Broker MaintenanceTicket Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Broker MaintenanceTicket Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Broker Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Broker MaintenanceTicket Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "ticketNo",
          "label": "Broker Ticket Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "issueType",
          "label": "Broker Issue Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "priority",
          "label": "Broker Priority",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "maintenanceTicketCode",
          "label": "Broker MaintenanceTicket Code"
        },
        {
          "key": "name",
          "label": "Broker MaintenanceTicket Name"
        },
        {
          "key": "category",
          "label": "Broker Category"
        },
        {
          "key": "ownerName",
          "label": "Property & Real Estate Management Owner"
        },
        {
          "key": "status",
          "label": "Broker MaintenanceTicket Status"
        },
        {
          "key": "ticketNo",
          "label": "Broker Ticket Number"
        },
        {
          "key": "issueType",
          "label": "Broker Issue Type"
        },
        {
          "key": "priority",
          "label": "Broker Priority"
        }
      ]
    },
    "BrokerUtilityBill": {
      "entityName": "BrokerUtilityBill",
      "title": "Broker Utility Bills",
      "route": "/broker-utility-bills",
      "createAction": "Manage Broker UtilityBill",
      "intro": "Broker Management uses broker utility bills to handle broker operations with domain-specific tracking.",
      "searchPlaceholder": "Search broker utility bills by code, name, category, owner, or status...",
      "emptyState": "No broker utility bills have been added yet.",
      "fields": [
        {
          "name": "utilityBillCode",
          "label": "Broker UtilityBill Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Broker UtilityBill Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Broker Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Broker UtilityBill Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "billNo",
          "label": "Broker Bill Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Broker Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Broker Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "utilityBillCode",
          "label": "Broker UtilityBill Code"
        },
        {
          "key": "name",
          "label": "Broker UtilityBill Name"
        },
        {
          "key": "category",
          "label": "Broker Category"
        },
        {
          "key": "ownerName",
          "label": "Property & Real Estate Management Owner"
        },
        {
          "key": "status",
          "label": "Broker UtilityBill Status"
        },
        {
          "key": "billNo",
          "label": "Broker Bill Number"
        },
        {
          "key": "amount",
          "label": "Broker Amount"
        },
        {
          "key": "paymentStatus",
          "label": "Broker Payment Status"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready broker management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage broker properties for Broker Management, Track broker tenants and operational ownership, Run assign tenant workflow, Generate broker reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "Broker Management domain modelling, Property & Real Estate Management CRUD and dashboard design, Broker workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "Broker Management needs a focused system for broker properties, broker tenants, broker leases, broker maintenance tickets, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "Broker Management domain modelling",
      "Property & Real Estate Management CRUD and dashboard design",
      "Broker workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  },
  "frontendType": "html-tailwind",
  "frontendName": "HTML + Tailwind",
  "frontendMode": "pure-html"
};

window.API_URL = 'http://localhost:18080/api';
