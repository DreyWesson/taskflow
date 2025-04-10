-- Organizations (Tenants)
CREATE TABLE "Organizations" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  active BOOLEAN NOT NULL DEFAULT true,
  external_auth_id VARCHAR(255), -- Reference to Auth service organization ID
  settings JSONB DEFAULT '{}',
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMP
);

-- Events
CREATE TABLE "Events" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES "Organizations"(id),
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL,
  event_type VARCHAR(100),
  description TEXT,
  theme_color VARCHAR(7),
  accent_color VARCHAR(7),
  font_family VARCHAR(100),
  start_date TIMESTAMP NOT NULL,
  end_date TIMESTAMP NOT NULL,
  timezone VARCHAR(50) DEFAULT 'UTC',
  rsvp_deadline TIMESTAMP,
  story TEXT,
  settings JSONB NOT NULL DEFAULT '{}',
  external_auth_id VARCHAR(255), -- Reference to Auth service event ID
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  published_at TIMESTAMP,
  status VARCHAR(20) NOT NULL DEFAULT 'draft',
  visibility VARCHAR(20) NOT NULL DEFAULT 'public',
  created_by VARCHAR(255), -- Reference to Auth service user ID
  deleted_at TIMESTAMP,
  
  -- Multi-tenant unique constraint
  CONSTRAINT event_org_slug_unique UNIQUE (organization_id, slug)
);

-- Event Cover Images
CREATE TABLE "EventCoverImages" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID NOT NULL REFERENCES "Events"(id),
  url TEXT NOT NULL,
  caption TEXT,
  order_index INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMP
);

-- Event Schedule Items
CREATE TABLE "EventScheduleItems" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID NOT NULL REFERENCES "Events"(id),
  title VARCHAR(255) NOT NULL,
  date TIMESTAMP NOT NULL,
  formatted_date VARCHAR(100),
  location_name VARCHAR(255),
  location_address TEXT,
  location_lat DECIMAL(10, 7),
  location_lng DECIMAL(10, 7),
  description TEXT,
  start_time VARCHAR(5),
  end_time VARCHAR(5),
  order_index INTEGER NOT NULL DEFAULT 0,
  
  -- Attire/Dress Code
  attire_title VARCHAR(255),
  attire_description TEXT,
  attire_order_deadline TIMESTAMP,
  attire_options JSONB DEFAULT '[]',
  
  -- QR Integration
  requires_check_in BOOLEAN DEFAULT false,
  qr_types VARCHAR[] DEFAULT ARRAY['check-in'],
  external_qr_config JSONB DEFAULT '{}', -- QR service configuration
  
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMP
);

-- Event Sections (content blocks)
CREATE TABLE "EventSections" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID NOT NULL REFERENCES "Events"(id),
  type VARCHAR(50) NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  order_index INTEGER NOT NULL DEFAULT 0,
  is_enabled BOOLEAN NOT NULL DEFAULT true,
  content JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMP
);

-- RSVP Form Configuration
CREATE TABLE "RSVPForms" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID NOT NULL REFERENCES "Events"(id),
  title VARCHAR(255) NOT NULL DEFAULT 'RSVP Form',
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  form_config JSONB NOT NULL DEFAULT '{}', -- Stores the form configuration
  step_config JSONB NOT NULL DEFAULT '[]', -- Multi-step configuration
  validation_rules JSONB DEFAULT '{}',
  success_message TEXT,
  integration_settings JSONB DEFAULT '{}', -- For third-party form integrations
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMP
);

-- Form Fields
CREATE TABLE "FormFields" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  form_id UUID NOT NULL REFERENCES "RSVPForms"(id),
  field_type VARCHAR(50) NOT NULL,
  name VARCHAR(100) NOT NULL,
  label VARCHAR(255) NOT NULL,
  placeholder TEXT,
  help_text TEXT,
  options JSONB,
  default_value JSONB,
  is_required BOOLEAN DEFAULT false,
  order_index INTEGER NOT NULL DEFAULT 0,
  step_id VARCHAR(50), -- For multi-step forms
  conditional_display JSONB,
  validation JSONB,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMP
);

-- Guests
CREATE TABLE "Guests" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID NOT NULL REFERENCES "Events"(id),
  invitation_id UUID,
  email VARCHAR(255),
  first_name VARCHAR(255) NOT NULL,
  last_name VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  invite_code VARCHAR(20) NOT NULL UNIQUE,
  is_invited BOOLEAN DEFAULT true,
  invite_sent BOOLEAN DEFAULT false,
  invite_sent_at TIMESTAMP,
  guest_type VARCHAR(50) DEFAULT 'primary', -- 'primary', 'plus_one', 'sub_guest'
  primary_guest_id UUID REFERENCES "Guests"(id), -- For plus ones and sub-guests
  data_source VARCHAR(50) DEFAULT 'direct', -- 'direct', 'csv', 'excel', 'google_form'
  import_batch_id UUID, -- For tracking batch imports
  custom_fields JSONB DEFAULT '{}',
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMP,
  
  CONSTRAINT guest_event_email_unique UNIQUE (event_id, email)
);

-- RSVPs
CREATE TABLE "RSVPs" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  guest_id UUID NOT NULL REFERENCES "Guests"(id) UNIQUE,
  status VARCHAR(20) NOT NULL DEFAULT 'pending', -- 'yes', 'no', 'maybe', 'pending'
  contact_preference VARCHAR(20) DEFAULT 'email', -- 'email', 'whatsapp'
  
  -- Connection to couple
  couple_connection VARCHAR(20), -- 'bride', 'groom', 'both'
  relationship_category VARCHAR(50), -- 'immediateFamily', 'extendedFamily', etc.
  specific_relationship VARCHAR(50), -- 'sibling', 'aunt', etc.
  
  -- Meal & events
  meal_categories VARCHAR[] DEFAULT '{}', -- Array of meal category choices
  dietary_restrictions TEXT,
  events_attending UUID[] DEFAULT '{}', -- Array of schedule item IDs
  
  -- Additional info
  song_requests TEXT,
  comments TEXT,
  form_responses JSONB DEFAULT '{}', -- Raw form responses
  responded_at TIMESTAMP DEFAULT NOW(),
  
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMP
);

-- QR Code References
CREATE TABLE "QRReferences" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  guest_id UUID NOT NULL REFERENCES "Guests"(id),
  event_id UUID NOT NULL REFERENCES "Events"(id),
  schedule_item_id UUID REFERENCES "EventScheduleItems"(id),
  external_qr_id VARCHAR(255) NOT NULL, -- ID from QR service
  external_request_id VARCHAR(255), -- Request ID to QR service 
  qr_type VARCHAR(50) NOT NULL, -- 'check-in', 'ticket', etc.
  fallback_code VARCHAR(20), -- Fallback code from QR service
  status VARCHAR(20) DEFAULT 'active', -- 'active', 'revoked', 'used'
  metadata JSONB DEFAULT '{}', -- Additional data from QR service
  request_payload JSONB, -- What was sent to QR service
  response_payload JSONB, -- What was received from QR service
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  revoked_at TIMESTAMP,
  
  CONSTRAINT unique_guest_schedule_qr UNIQUE (guest_id, schedule_item_id, qr_type)
);

-- Guest Check-ins
CREATE TABLE "GuestCheckIns" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  guest_id UUID NOT NULL REFERENCES "Guests"(id),
  event_id UUID NOT NULL REFERENCES "Events"(id),
  schedule_item_id UUID REFERENCES "EventScheduleItems"(id),
  qr_reference_id UUID REFERENCES "QRReferences"(id),
  check_in_time TIMESTAMP NOT NULL DEFAULT NOW(),
  check_in_type VARCHAR(20) NOT NULL DEFAULT 'qr', -- 'manual', 'qr', 'code'
  check_in_location VARCHAR(255),
  checked_in_by VARCHAR(255), -- Reference to Auth service user ID
  verification_method VARCHAR(50), -- 'qr_scan', 'code', 'lookup'
  verification_details JSONB DEFAULT '{}',
  notes TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Import Batches
CREATE TABLE "ImportBatches" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID NOT NULL REFERENCES "Events"(id),
  organization_id UUID NOT NULL REFERENCES "Organizations"(id),
  import_type VARCHAR(50) NOT NULL, -- 'csv', 'excel', 'google_form'
  file_name VARCHAR(255),
  original_file_path TEXT,
  processed_file_path TEXT,
  mapping_config JSONB DEFAULT '{}', -- Column mappings
  status VARCHAR(20) NOT NULL DEFAULT 'processing', -- 'processing', 'completed', 'failed'
  imported_by VARCHAR(255), -- Reference to Auth service user ID
  records_total INTEGER DEFAULT 0,
  records_successful INTEGER DEFAULT 0,
  records_failed INTEGER DEFAULT 0,
  error_details JSONB DEFAULT '{}',
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMP
);

-- Import Errors
CREATE TABLE "ImportErrors" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  batch_id UUID NOT NULL REFERENCES "ImportBatches"(id),
  row_number INTEGER,
  raw_data JSONB,
  error_message TEXT,
  error_type VARCHAR(50), -- 'validation', 'duplicate', 'missing_field', etc.
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Webhooks
CREATE TABLE "Webhooks" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES "Organizations"(id),
  event_id UUID REFERENCES "Events"(id),
  name VARCHAR(255) NOT NULL,
  endpoint_url TEXT NOT NULL,
  event_types VARCHAR[] NOT NULL, -- Array of event types to trigger webhook
  secret_key VARCHAR(255), -- For webhook signature verification
  is_active BOOLEAN DEFAULT true,
  headers JSONB DEFAULT '{}',
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMP
);

-- Webhook Deliveries
CREATE TABLE "WebhookDeliveries" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  webhook_id UUID NOT NULL REFERENCES "Webhooks"(id),
  event_type VARCHAR(50) NOT NULL,
  payload JSONB NOT NULL,
  response_status INTEGER,
  response_body TEXT,
  status VARCHAR(20) NOT NULL, -- 'success', 'failure', 'pending'
  error_message TEXT,
  attempt_count INTEGER DEFAULT 1,
  next_attempt_at TIMESTAMP,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMP
);

-- Auth Integration Cache
CREATE TABLE "AuthCache" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  token_hash VARCHAR(255) UNIQUE NOT NULL, -- Hashed token for lookup
  user_id VARCHAR(255) NOT NULL, -- User ID from Auth service
  permissions JSONB NOT NULL DEFAULT '[]', -- Array of permissions
  resource_access JSONB NOT NULL DEFAULT '{}', -- Resource-specific permissions
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Service Integration Logs
CREATE TABLE "IntegrationLogs" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  service_name VARCHAR(50) NOT NULL, -- 'auth', 'qr'
  organization_id UUID REFERENCES "Organizations"(id),
  event_id UUID REFERENCES "Events"(id),
  request_type VARCHAR(50) NOT NULL, -- 'token_validation', 'qr_generation', etc.
  request_data JSONB,
  response_data JSONB,
  status VARCHAR(20) NOT NULL, -- 'success', 'failure'
  error_message TEXT,
  duration_ms INTEGER, -- Request duration in milliseconds
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Rate Limiting
CREATE TABLE "RateLimits" (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  key VARCHAR(255) NOT NULL UNIQUE, -- IP, user ID, or other identifier
  endpoint VARCHAR(255) NOT NULL,
  request_count INTEGER DEFAULT 1,
  reset_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Indexes
-- Organizations
CREATE INDEX idx_organizations_slug ON "Organizations"(slug);
CREATE INDEX idx_organizations_external_auth_id ON "Organizations"(external_auth_id);

-- Events
CREATE INDEX idx_events_org_id ON "Events"(organization_id);
CREATE INDEX idx_events_slug ON "Events"(slug);
CREATE INDEX idx_events_external_auth_id ON "Events"(external_auth_id);
CREATE INDEX idx_events_status ON "Events"(status);
CREATE INDEX idx_events_dates ON "Events"(start_date, end_date);

-- Cover Images
CREATE INDEX idx_event_cover_images_event_id ON "EventCoverImages"(event_id);

-- Schedule Items
CREATE INDEX idx_event_schedule_event_id ON "EventScheduleItems"(event_id);
CREATE INDEX idx_event_schedule_date ON "EventScheduleItems"(date);

-- Event Sections
CREATE INDEX idx_event_sections_event_id ON "EventSections"(event_id);
CREATE INDEX idx_event_sections_type ON "EventSections"(type);

-- RSVP Forms
CREATE INDEX idx_rsvp_forms_event_id ON "RSVPForms"(event_id);

-- Form Fields
CREATE INDEX idx_form_fields_form_id ON "FormFields"(form_id);
CREATE INDEX idx_form_fields_step_id ON "FormFields"(step_id);

-- Guests
CREATE INDEX idx_guests_event_id ON "Guests"(event_id);
CREATE INDEX idx_guests_invitation_id ON "Guests"(invitation_id);
CREATE INDEX idx_guests_invite_code ON "Guests"(invite_code);
CREATE INDEX idx_guests_primary_guest_id ON "Guests"(primary_guest_id);
CREATE INDEX idx_guests_import_batch_id ON "Guests"(import_batch_id);
CREATE INDEX idx_guests_email ON "Guests"(email);

-- RSVPs
CREATE INDEX idx_rsvps_guest_id ON "RSVPs"(guest_id);
CREATE INDEX idx_rsvps_status ON "RSVPs"(status);

-- QR References
CREATE INDEX idx_qr_references_guest_id ON "QRReferences"(guest_id);
CREATE INDEX idx_qr_references_event_id ON "QRReferences"(event_id);
CREATE INDEX idx_qr_references_schedule_item_id ON "QRReferences"(schedule_item_id);
CREATE INDEX idx_qr_references_external_qr_id ON "QRReferences"(external_qr_id);
CREATE INDEX idx_qr_references_status ON "QRReferences"(status);

-- Guest Check-ins
CREATE INDEX idx_guest_check_ins_guest_id ON "GuestCheckIns"(guest_id);
CREATE INDEX idx_guest_check_ins_event_id ON "GuestCheckIns"(event_id);
CREATE INDEX idx_guest_check_ins_schedule_item_id ON "GuestCheckIns"(schedule_item_id);
CREATE INDEX idx_guest_check_ins_check_in_time ON "GuestCheckIns"(check_in_time);

-- Import Batches
CREATE INDEX idx_import_batches_event_id ON "ImportBatches"(event_id);
CREATE INDEX idx_import_batches_organization_id ON "ImportBatches"(organization_id);
CREATE INDEX idx_import_batches_status ON "ImportBatches"(status);

-- Import Errors
CREATE INDEX idx_import_errors_batch_id ON "ImportErrors"(batch_id);

-- Webhooks
CREATE INDEX idx_webhooks_organization_id ON "Webhooks"(organization_id);
CREATE INDEX idx_webhooks_event_id ON "Webhooks"(event_id);

-- Webhook Deliveries
CREATE INDEX idx_webhook_deliveries_webhook_id ON "WebhookDeliveries"(webhook_id);
CREATE INDEX idx_webhook_deliveries_status ON "WebhookDeliveries"(status);

-- Auth Cache
CREATE INDEX idx_auth_cache_token_hash ON "AuthCache"(token_hash);
CREATE INDEX idx_auth_cache_user_id ON "AuthCache"(user_id);
CREATE INDEX idx_auth_cache_expires_at ON "AuthCache"(expires_at);

-- Integration Logs
CREATE INDEX idx_integration_logs_service_name ON "IntegrationLogs"(service_name);
CREATE INDEX idx_integration_logs_event_id ON "IntegrationLogs"(event_id);
CREATE INDEX idx_integration_logs_organization_id ON "IntegrationLogs"(organization_id);
CREATE INDEX idx_integration_logs_created_at ON "IntegrationLogs"(created_at);

-- Rate Limiting
CREATE INDEX idx_rate_limits_key ON "RateLimits"(key);
CREATE INDEX idx_rate_limits_reset_at ON "RateLimits"(reset_at);