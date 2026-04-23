-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ── FACILITIES ──────────────────────────────────────────────────────
CREATE TABLE facilities (
  id         UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  name       VARCHAR(255) NOT NULL,
  address    TEXT,
  city       VARCHAR(100),
  pincode    VARCHAR(10),
  lat        NUMERIC(10,7),
  lng        NUMERIC(10,7),
  phone      VARCHAR(15),
  maps_url   TEXT,
  photos     TEXT[]      DEFAULT '{}',
  active     BOOLEAN     DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── COMPANIES (B2B — placeholder for Sprint 9) ──────────────────────
CREATE TABLE companies (
  id             UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
  name           VARCHAR(255) NOT NULL,
  gstin          VARCHAR(20),
  contact_name   VARCHAR(255),
  contact_email  VARCHAR(255),
  contact_phone  VARCHAR(15),
  employee_count INT,
  status         VARCHAR(20)   DEFAULT 'pending',
  wallet_balance NUMERIC(12,2) DEFAULT 0,
  created_at     TIMESTAMPTZ   DEFAULT NOW()
);

-- ── USERS ────────────────────────────────────────────────────────────
CREATE TABLE users (
  id         UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  phone      VARCHAR(15) UNIQUE NOT NULL,
  email      VARCHAR(255),
  name       VARCHAR(255),
  dob        DATE,
  gender     VARCHAR(10),
  city       VARCHAR(100),
  pincode    VARCHAR(10),
  role       VARCHAR(20)  DEFAULT 'patient',
  company_id UUID         REFERENCES companies(id),
  created_at TIMESTAMPTZ  DEFAULT NOW(),
  updated_at TIMESTAMPTZ  DEFAULT NOW()
);
CREATE INDEX idx_users_phone   ON users(phone);
CREATE INDEX idx_users_company ON users(company_id);

-- ── FAMILY MEMBERS ───────────────────────────────────────────────────
CREATE TABLE family_members (
  id         UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID        REFERENCES users(id) ON DELETE CASCADE,
  name       VARCHAR(255) NOT NULL,
  dob        DATE,
  gender     VARCHAR(10),
  relation   VARCHAR(50),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── TESTS ────────────────────────────────────────────────────────────
CREATE TABLE tests (
  id              UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
  slug            VARCHAR(255)  UNIQUE NOT NULL,
  name            VARCHAR(255)  NOT NULL,
  description     TEXT,
  preparation     TEXT,
  sample_type     VARCHAR(50),
  tat_hours       INT           DEFAULT 24,
  price           NUMERIC(10,2) NOT NULL,
  mrp             NUMERIC(10,2),
  is_package      BOOLEAN       DEFAULT FALSE,
  concern_tags    TEXT[]        DEFAULT '{}',
  home_collection BOOLEAN       DEFAULT TRUE,
  active          BOOLEAN       DEFAULT TRUE,
  sort_weight     INT           DEFAULT 0,
  created_at      TIMESTAMPTZ   DEFAULT NOW()
);
CREATE INDEX idx_tests_slug    ON tests(slug);
CREATE INDEX idx_tests_concern ON tests USING GIN(concern_tags);
CREATE INDEX idx_tests_active  ON tests(active, sort_weight DESC);

-- ── TEST COMPONENTS (packages) ───────────────────────────────────────
CREATE TABLE test_components (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  package_id UUID REFERENCES tests(id) ON DELETE CASCADE,
  test_id    UUID REFERENCES tests(id),
  UNIQUE(package_id, test_id)
);

-- ── DOCTORS ──────────────────────────────────────────────────────────
CREATE TABLE doctors (
  id               UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
  name             VARCHAR(255)  NOT NULL,
  photo_url        TEXT,
  speciality       VARCHAR(100)  NOT NULL,
  qualifications   VARCHAR(500),
  experience_yrs   INT,
  languages        TEXT[]        DEFAULT '{"English","Kannada"}',
  bio              TEXT,
  fee_video        NUMERIC(10,2),
  fee_inperson     NUMERIC(10,2),
  facility_id      UUID          REFERENCES facilities(id),
  accepts_video    BOOLEAN       DEFAULT TRUE,
  accepts_inperson BOOLEAN       DEFAULT TRUE,
  active           BOOLEAN       DEFAULT TRUE,
  created_at       TIMESTAMPTZ   DEFAULT NOW()
);
CREATE INDEX idx_doctors_speciality ON doctors(speciality);
CREATE INDEX idx_doctors_facility   ON doctors(facility_id);

-- ── SLOTS ────────────────────────────────────────────────────────────
CREATE TABLE bookings (
  id               UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          UUID        REFERENCES users(id),
  family_member_id UUID        REFERENCES family_members(id),
  guest_phone      VARCHAR(15),
  guest_name       VARCHAR(255),
  type             VARCHAR(20) NOT NULL,
  status           VARCHAR(20) DEFAULT 'pending',
  address          JSONB,
  collection_slot  TIMESTAMPTZ,
  notes            TEXT,
  company_id       UUID        REFERENCES companies(id),
  created_at       TIMESTAMPTZ DEFAULT NOW(),
  updated_at       TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_bookings_user   ON bookings(user_id);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_guest  ON bookings(guest_phone);

CREATE TABLE slots (
  id         UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  doctor_id  UUID        REFERENCES doctors(id) ON DELETE CASCADE,
  start_time TIMESTAMPTZ NOT NULL,
  end_time   TIMESTAMPTZ NOT NULL,
  type       VARCHAR(20) NOT NULL,
  status     VARCHAR(20) DEFAULT 'available',
  booking_id UUID        REFERENCES bookings(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_slots_doctor_time ON slots(doctor_id, start_time);
CREATE INDEX idx_slots_status      ON slots(status, start_time);

-- ── BOOKING ITEMS ────────────────────────────────────────────────────
CREATE TABLE booking_items (
  id          UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id  UUID          REFERENCES bookings(id) ON DELETE CASCADE,
  test_id     UUID          REFERENCES tests(id),
  doctor_id   UUID          REFERENCES doctors(id),
  slot_id     UUID          REFERENCES slots(id),
  unit_price  NUMERIC(10,2) NOT NULL,
  discount    NUMERIC(10,2) DEFAULT 0,
  final_price NUMERIC(10,2) NOT NULL,
  is_upsell   BOOLEAN       DEFAULT FALSE,
  CONSTRAINT chk_item_type CHECK (test_id IS NOT NULL OR doctor_id IS NOT NULL)
);

-- ── PAYMENTS ─────────────────────────────────────────────────────────
CREATE TABLE payments (
  id                 UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id         UUID          REFERENCES bookings(id),
  razorpay_order_id  VARCHAR(100)  UNIQUE,
  razorpay_pay_id    VARCHAR(100),
  amount             NUMERIC(10,2) NOT NULL,
  currency           VARCHAR(10)   DEFAULT 'INR',
  status             VARCHAR(20)   DEFAULT 'created',
  method             VARCHAR(50),
  paid_at            TIMESTAMPTZ,
  company_id         UUID          REFERENCES companies(id),
  created_at         TIMESTAMPTZ   DEFAULT NOW()
);

-- ── UPSELL RULES ─────────────────────────────────────────────────────
CREATE TABLE upsell_rules (
  id               UUID    PRIMARY KEY DEFAULT gen_random_uuid(),
  trigger_test_ids UUID[]  NOT NULL,
  bundle_test_ids  UUID[]  NOT NULL,
  label            VARCHAR(255),
  discount_pct     INT     DEFAULT 0,
  priority         INT     DEFAULT 0,
  active           BOOLEAN DEFAULT TRUE,
  created_at       TIMESTAMPTZ DEFAULT NOW()
);

-- ── AUDIT LOG ────────────────────────────────────────────────────────
CREATE TABLE audit_log (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID        REFERENCES users(id),
  action      VARCHAR(100) NOT NULL,
  record_type VARCHAR(50),
  record_id   UUID,
  ip_address  INET,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);