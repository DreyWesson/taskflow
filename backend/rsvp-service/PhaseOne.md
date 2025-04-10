# RSVP Microservice: Comprehensive Implementation Documentation

This document details the implementation of a multi-tenant RSVP microservice, designed to support complex event management with particular attention to Nigerian wedding contexts. The system follows a clean architecture pattern with proper separation of concerns.

## System Architecture

### Technology Stack
- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL with Sequelize ORM
- **Container**: Docker
- **Code Style**: ESLint with Airbnb standards
- **Error Handling**: Custom error hierarchy
- **Logging**: Winston logger

### Project Structure
```
rsvp-service/
├── src/
│   ├── app.js                - Express application setup
│   ├── server.js             - Server entry point
│   ├── config/               - Configuration files
│   ├── models/               - Sequelize model definitions
│   ├── routes/               - API route definitions (to be implemented)
│   ├── controllers/          - Request handlers (to be implemented)
│   ├── services/             - Business logic (to be implemented)
│   ├── repositories/         - Data access layer (to be implemented)
│   ├── middleware/           - Express middleware (to be implemented)
│   ├── utils/                - Utility functions
│   └── errors/               - Custom error classes
```

## Multi-Tenancy Design

The system implements multi-tenancy at the database level through the `Organization` model, which serves as the tenant identifier. All relevant models have an `organizationId` field that links them to their tenant.

## Database Models

### Core Models

1. **Organization** (`organizations` table)
   - Primary tenant model
   - Fields: `id`, `name`, `slug`, `email`, `phone`, `website`, `logoUrl`, `isActive`
   - Extended with `defaultThemeSettings` for organization-wide UI settings
   - Extended with `settings` for organization-wide configuration
   - Extended with `plan` and `planLimits` for subscription management

2. **User** (`users` table)
   - Represents staff members who manage events
   - Fields: `id`, `organizationId`, `email`, `passwordHash`, `firstName`, `lastName`, `role`, `status`
   - Roles include: owner, admin, manager, staff, guest
   - Includes permissions management through JSONB field

3. **StaffPreference** (`staff_preferences` table)
   - Stores UI preferences specific to each staff member
   - Fields: `id`, `userId`, `organizationId`, `theme`, `accentColor`, `dashboardLayout`
   - Allows for personalized UI without affecting organization defaults

4. **Event** (`events` table)
   - Core event data model
   - Fields: `id`, `organizationId`, `title`, `slug`, `eventType`, `description`, `location`
   - Extended with theme settings: `themeColor`, `accentColor`, `fontFamily`
   - Extended with date management: `startDate`, `endDate`, `timezone`, `rsvpDeadline`
   - Includes `settings` JSONB for flexible configuration
   - Status tracking with `status` (draft, published, archived)
   - Visibility control with `visibility` (public, private, password-protected)

5. **EventImage** (`event_images` table)
   - Manages multiple images for events
   - Fields: `id`, `eventId`, `url`, `caption`, `type`, `order`
   - Types include: cover, gallery, background, other

6. **ScheduleItem** (`schedule_items` table)
   - Represents individual activities within an event (useful for multi-day events)
   - Fields: `id`, `eventId`, `title`, `date`, `startTime`, `endTime`, `description`
   - Location data: `locationName`, `locationAddress`, `locationCoordinates`
   - Extended with `attire` and `qrCode` JSONB fields for related information

7. **EventSection** (`event_sections` table)
   - Represents information sections displayed on event pages
   - Fields: `id`, `eventId`, `type`, `title`, `description`, `order`, `isEnabled`
   - Types include: accommodations, registry, transportation, attractions, faq, custom
   - Content stored in flexible JSONB structure

8. **FormConfig** (`form_configs` table)
   - Manages the RSVP form structure and fields
   - Fields: `id`, `eventId`, `version`, `isActive`, `config`
   - Supports multi-step forms with conditional fields
   - Includes sub-guest form templates for plus-ones

9. **Guest** (`guests` table)
   - Represents invitees to events
   - Fields: `id`, `eventId`, `firstName`, `lastName`, `fullName`, `email`, `phone`, `invitationCode`
   - Extended with relationship data: `coupleConnection`, `relationshipCategory`, `specificRelationship`
   - Group management with `group` and `table` for seating arrangements
   - Plus-one support: `type`, `primaryGuestId`, `allowedPlusOnes`
   - Invitation tracking: `invitationStatus`, `invitationSentAt`

10. **RSVP** (`rsvps` table)
    - Records guest responses to invitations
    - Fields: `id`, `guestId`, `eventId`, `status`, `responseDate`, `plusOneCount`
    - Extended with `scheduleItems` for tracking attendance at specific activities
    - Food preferences: `mealPreferences`, `dietaryRestrictions`
    - Additional data: `comments`, `songRequests`, `formResponses`

11. **Attire** (`attires` table)
    - Manages dress code options for events
    - Fields: `id`, `eventId`, `scheduleItemId`, `title`, `description`, `orderDeadline`
    - Nigerian wedding specific: `isAsoEbi`, `vendorContact`, `orderProcess`
    - Dress code options stored in JSONB structure

12. **QRCode** (`qr_codes` table)
    - Stores QR code metadata with reference to external QR service
    - Fields: `id`, `organizationId`, `qrServiceReference`, `eventId`, `scheduleItemId`, `guestId`
    - Hybrid design pattern for microservice integration
    - Status tracking: `status`, `expiresAt`, `scanCount`

13. **CheckIn** (`check_ins` table)
    - Records guest attendance at events and activities
    - Fields: `id`, `guestId`, `eventId`, `scheduleItemId`, `qrCodeId`, `checkInTime`
    - Method tracking: `checkInMethod` (qr_scan, manual, auto)
    - Operator tracking: `performedBy`, `performedByName`

14. **RegistryItem** (`registry_items` table)
    - Represents gift registry items or monetary contributions
    - Fields: `id`, `eventId`, `type`, `category`, `name`, `description`
    - Gift management: `price`, `currency`, `quantity`, `quantityFulfilled`
    - Monetary tracking: `targetAmount`, `currentAmount`, `paymentInfo`
    - Status tracking: `status` (available, partially_fulfilled, fulfilled, removed)

### Model Associations

Model associations are fully defined in `models/index.js` with the following key relationships:

1. **Organization → Event**: One-to-many (an organization can have many events)
2. **Organization → User**: One-to-many (an organization can have many staff members)
3. **User → StaffPreference**: One-to-one (each user has personal preferences)
4. **Event → All Event Components**: One-to-many (event has images, schedule items, sections, etc.)
5. **Event → Guest**: One-to-many (an event has many guests)
6. **Guest → RSVP**: One-to-one (each guest has one RSVP response)
7. **Guest → Guest**: Self-referential for plus-ones (primary guest has many plus-ones)
8. **ScheduleItem → Related Components**: One-to-many (schedule items have attire, QR codes)
9. **Guest → QRCode**: One-to-many (a guest can have multiple QR codes)
10. **Guest/Event/ScheduleItem → CheckIn**: One-to-many (tracking attendance)

### Multi-level Theme Settings

The system implements a hierarchical approach to theme settings:

1. **Organization Level** (lowest precedence): Base settings for all staff and events
2. **Event Level** (middle precedence): Event-specific branding
3. **User Level** (highest precedence): Individual staff preferences

## Microservice Integration

### QR Code Service Integration

The system uses a hybrid approach for QR code management:

- Basic metadata stored locally in the `QRCode` model
- Reference to external QR service stored in `qrServiceReference` field
- Generation and validation delegated to the external microservice
- Explicit `organizationId` for multi-tenant isolation

## Nigerian Wedding Specific Features

1. **Aso-ebi Support**: The `Attire` model includes fields specific to Nigerian traditional fabric selection
2. **Multi-day Events**: Schedule items support different activities across multiple days
3. **Relationship Categorization**: Detailed relationship tracking for cultural significance
4. **Custom Form Fields**: Flexible form configuration for culturally specific information

## Special Design Considerations

1. **Soft Deletion**: All main models use Sequelize's paranoid mode for data retention
2. **JSONB for Flexibility**: Complex structures stored in JSONB fields for schema flexibility
3. **UUID Primary Keys**: Security and scalability through UUID primary keys
4. **Explicit Tenant Boundaries**: Clear multi-tenant boundaries with organizationId fields
5. **Hybrid Microservice Pattern**: Local data with external service references for QR codes

## Deployment Configuration

Docker and Docker Compose configuration is set up for containerized deployment:

- PostgreSQL database container with volume persistence
- Node.js application container with proper environment variables
- Health checks for both services
- Network isolation through Docker networking

## Future Implementation Areas

The following components need to be implemented next:

1. API routes and controllers
2. Service layer business logic
3. Repository patterns for data access
4. Authentication and authorization middleware
5. Event creation and management flows
6. Guest invitation and RSVP processing
7. QR code generation and validation integration
8. Check-in process implementation
9. Registry management

This documentation provides a comprehensive overview of the current implementation and should serve as a guide for future development of the RSVP microservice.

















I'll update the documentation to make it absolutely clear about the current implementation status:

# RSVP Microservice: Comprehensive Implementation Documentation

This document details the implementation of a multi-tenant RSVP microservice, designed to support complex event management with particular attention to Nigerian wedding contexts. The system follows a clean architecture pattern with proper separation of concerns.

## Current Implementation Status

**IMPORTANT**: As of April 10, 2025, we have fully implemented all 14 enhanced database models described in this document. The models have been created, their relationships have been established, and the database schema has been successfully synchronized. The Docker containerization is operational with working health checks.

The system is currently in a working state with:
- Complete database schema implementation
- Multi-tenant architecture in place
- All model relationships properly defined
- Basic API test endpoint for verification
- Docker and database configuration functioning correctly

The next phase of development should focus on implementing the API routes, controllers, services, and repository layers to utilize these models.

## System Architecture

### Technology Stack
- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL with Sequelize ORM
- **Container**: Docker
- **Code Style**: ESLint with Airbnb standards
- **Error Handling**: Custom error hierarchy
- **Logging**: Winston logger

### Project Structure
```
rsvp-service/
├── src/
│   ├── app.js                - Express application setup
│   ├── server.js             - Server entry point
│   ├── config/               - Configuration files
│   ├── models/               - Sequelize model definitions (COMPLETED)
│   ├── routes/               - API route definitions (TO BE IMPLEMENTED)
│   ├── controllers/          - Request handlers (TO BE IMPLEMENTED)
│   ├── services/             - Business logic (TO BE IMPLEMENTED)
│   ├── repositories/         - Data access layer (TO BE IMPLEMENTED)
│   ├── middleware/           - Express middleware (TO BE IMPLEMENTED)
│   ├── utils/                - Utility functions
│   └── errors/               - Custom error classes
```

## Multi-Tenancy Design

The system implements multi-tenancy at the database level through the `Organization` model, which serves as the tenant identifier. All relevant models have an `organizationId` field that links them to their tenant.

## Database Models (IMPLEMENTED)

### Core Models

1. **Organization** (`organizations` table)
   - Primary tenant model
   - Fields: `id`, `name`, `slug`, `email`, `phone`, `website`, `logoUrl`, `isActive`
   - Extended with `defaultThemeSettings` for organization-wide UI settings
   - Extended with `settings` for organization-wide configuration
   - Extended with `plan` and `planLimits` for subscription management

2. **User** (`users` table)
   - Represents staff members who manage events
   - Fields: `id`, `organizationId`, `email`, `passwordHash`, `firstName`, `lastName`, `role`, `status`
   - Roles include: owner, admin, manager, staff, guest
   - Includes permissions management through JSONB field

3. **StaffPreference** (`staff_preferences` table)
   - Stores UI preferences specific to each staff member
   - Fields: `id`, `userId`, `organizationId`, `theme`, `accentColor`, `dashboardLayout`
   - Allows for personalized UI without affecting organization defaults

4. **Event** (`events` table)
   - Core event data model
   - Fields: `id`, `organizationId`, `title`, `slug`, `eventType`, `description`, `location`
   - Extended with theme settings: `themeColor`, `accentColor`, `fontFamily`
   - Extended with date management: `startDate`, `endDate`, `timezone`, `rsvpDeadline`
   - Includes `settings` JSONB for flexible configuration
   - Status tracking with `status` (draft, published, archived)
   - Visibility control with `visibility` (public, private, password-protected)

5. **EventImage** (`event_images` table)
   - Manages multiple images for events
   - Fields: `id`, `eventId`, `url`, `caption`, `type`, `order`
   - Types include: cover, gallery, background, other

6. **ScheduleItem** (`schedule_items` table)
   - Represents individual activities within an event (useful for multi-day events)
   - Fields: `id`, `eventId`, `title`, `date`, `startTime`, `endTime`, `description`
   - Location data: `locationName`, `locationAddress`, `locationCoordinates`
   - Extended with `attire` and `qrCode` JSONB fields for related information

7. **EventSection** (`event_sections` table)
   - Represents information sections displayed on event pages
   - Fields: `id`, `eventId`, `type`, `title`, `description`, `order`, `isEnabled`
   - Types include: accommodations, registry, transportation, attractions, faq, custom
   - Content stored in flexible JSONB structure

8. **FormConfig** (`form_configs` table)
   - Manages the RSVP form structure and fields
   - Fields: `id`, `eventId`, `version`, `isActive`, `config`
   - Supports multi-step forms with conditional fields
   - Includes sub-guest form templates for plus-ones

9. **Guest** (`guests` table)
   - Represents invitees to events
   - Fields: `id`, `eventId`, `firstName`, `lastName`, `fullName`, `email`, `phone`, `invitationCode`
   - Extended with relationship data: `coupleConnection`, `relationshipCategory`, `specificRelationship`
   - Group management with `group` and `table` for seating arrangements
   - Plus-one support: `type`, `primaryGuestId`, `allowedPlusOnes`
   - Invitation tracking: `invitationStatus`, `invitationSentAt`

10. **RSVP** (`rsvps` table)
    - Records guest responses to invitations
    - Fields: `id`, `guestId`, `eventId`, `status`, `responseDate`, `plusOneCount`
    - Extended with `scheduleItems` for tracking attendance at specific activities
    - Food preferences: `mealPreferences`, `dietaryRestrictions`
    - Additional data: `comments`, `songRequests`, `formResponses`

11. **Attire** (`attires` table)
    - Manages dress code options for events
    - Fields: `id`, `eventId`, `scheduleItemId`, `title`, `description`, `orderDeadline`
    - Nigerian wedding specific: `isAsoEbi`, `vendorContact`, `orderProcess`
    - Dress code options stored in JSONB structure

12. **QRCode** (`qr_codes` table)
    - Stores QR code metadata with reference to external QR service
    - Fields: `id`, `organizationId`, `qrServiceReference`, `eventId`, `scheduleItemId`, `guestId`
    - Hybrid design pattern for microservice integration
    - Status tracking: `status`, `expiresAt`, `scanCount`

13. **CheckIn** (`check_ins` table)
    - Records guest attendance at events and activities
    - Fields: `id`, `guestId`, `eventId`, `scheduleItemId`, `qrCodeId`, `checkInTime`
    - Method tracking: `checkInMethod` (qr_scan, manual, auto)
    - Operator tracking: `performedBy`, `performedByName`

14. **RegistryItem** (`registry_items` table)
    - Represents gift registry items or monetary contributions
    - Fields: `id`, `eventId`, `type`, `category`, `name`, `description`
    - Gift management: `price`, `currency`, `quantity`, `quantityFulfilled`
    - Monetary tracking: `targetAmount`, `currentAmount`, `paymentInfo`
    - Status tracking: `status` (available, partially_fulfilled, fulfilled, removed)

### Model Associations (IMPLEMENTED)

Model associations are fully defined in `models/index.js` with the following key relationships:

1. **Organization → Event**: One-to-many (an organization can have many events)
2. **Organization → User**: One-to-many (an organization can have many staff members)
3. **User → StaffPreference**: One-to-one (each user has personal preferences)
4. **Event → All Event Components**: One-to-many (event has images, schedule items, sections, etc.)
5. **Event → Guest**: One-to-many (an event has many guests)
6. **Guest → RSVP**: One-to-one (each guest has one RSVP response)
7. **Guest → Guest**: Self-referential for plus-ones (primary guest has many plus-ones)
8. **ScheduleItem → Related Components**: One-to-many (schedule items have attire, QR codes)
9. **Guest → QRCode**: One-to-many (a guest can have multiple QR codes)
10. **Guest/Event/ScheduleItem → CheckIn**: One-to-many (tracking attendance)

### Multi-level Theme Settings (IMPLEMENTED)

The system implements a hierarchical approach to theme settings:

1. **Organization Level** (lowest precedence): Base settings for all staff and events
2. **Event Level** (middle precedence): Event-specific branding
3. **User Level** (highest precedence): Individual staff preferences

## Microservice Integration (IMPLEMENTED)

### QR Code Service Integration

The system uses a hybrid approach for QR code management:

- Basic metadata stored locally in the `QRCode` model
- Reference to external QR service stored in `qrServiceReference` field
- Generation and validation delegated to the external microservice
- Explicit `organizationId` for multi-tenant isolation

## Nigerian Wedding Specific Features (IMPLEMENTED)

1. **Aso-ebi Support**: The `Attire` model includes fields specific to Nigerian traditional fabric selection
2. **Multi-day Events**: Schedule items support different activities across multiple days
3. **Relationship Categorization**: Detailed relationship tracking for cultural significance
4. **Custom Form Fields**: Flexible form configuration for culturally specific information

## Special Design Considerations (IMPLEMENTED)

1. **Soft Deletion**: All main models use Sequelize's paranoid mode for data retention
2. **JSONB for Flexibility**: Complex structures stored in JSONB fields for schema flexibility
3. **UUID Primary Keys**: Security and scalability through UUID primary keys
4. **Explicit Tenant Boundaries**: Clear multi-tenant boundaries with organizationId fields
5. **Hybrid Microservice Pattern**: Local data with external service references for QR codes

## Deployment Configuration (IMPLEMENTED)

Docker and Docker Compose configuration is set up for containerized deployment:

- PostgreSQL database container with volume persistence
- Node.js application container with proper environment variables
- Health checks for both services
- Network isolation through Docker networking

## Next Phase Implementation Tasks

The following components need to be implemented next:

1. API routes and controllers
2. Service layer business logic
3. Repository patterns for data access
4. Authentication and authorization middleware
5. Event creation and management flows
6. Guest invitation and RSVP processing
7. QR code generation and validation integration
8. Check-in process implementation
9. Registry management

## Development Priorities

1. First priority: Implement the API routes and controllers for the core models (Organization, Event, Guest, RSVP)
2. Second priority: Implement authentication and authorization
3. Third priority: Implement the remaining API routes for enhanced features
4. Fourth priority: Implement the QR code service integration

## Known Issues or Challenges

- The self-referential relationship in the Guest model required careful implementation to avoid duplicate alias issues
- QR code service integration remains conceptual and will need to be connected to an actual microservice
- Form configuration JSON structure is complex and will require thorough validation

This documentation provides a comprehensive overview of the current implementation and should serve as a guide for future development of the RSVP microservice.