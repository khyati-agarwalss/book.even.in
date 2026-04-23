-- ── FACILITIES ───────────────────────────────────────────────────────
INSERT INTO facilities (id, name, address, city, pincode, lat, lng, phone, maps_url, photos) VALUES
(
  '11111111-1111-1111-1111-111111111111',
  'Even Hospital',
  '29/2, Race Course Rd, Madhava Nagar, Gandhi Nagar',
  'Bengaluru', '560001',
  12.9766, 77.5993,
  '080 4749 5555',
  'https://maps.app.goo.gl/adNfdCfyFdedJ1Ck6',
  ARRAY[
    'https://cdn.even.in/images/hospitals/even_hospital_racecourse_blr1.jpg'
  ]
),
(
  '22222222-2222-2222-2222-222222222222',
  'Even Clinic, JP Nagar',
  'Above Blue Tokai Coffee Roasters, First Floor, 100 Feet Ring Rd, JP Nagar 4th Phase',
  'Bengaluru', '560078',
  12.9079, 77.5930,
  '080 4749 5555',
  'https://maps.app.goo.gl/8GfLCNkaJD3Weu8y5',
  ARRAY[
    'https://appdata.even.in/even-prod-app-data/even_clinics/Even Clinic, JP Nagar_3JsOjC4EdRg30lMWrYrI.jpeg'
  ]
),
(
  '33333333-3333-3333-3333-333333333333',
  'Even Clinic, Hebbal',
  '2nd Floor, Unit No 850, Rajendra Infotech Rd, CQAL Layout, Sahakar Nagar',
  'Bengaluru', '560092',
  13.0453, 77.5943,
  '080 4749 5555',
  'https://maps.app.goo.gl/FCj8mZPseSSYyU3V7',
  ARRAY[
    'https://appdata.even.in/even-prod-app-data/even_clinics/Even Clinic, Hebbal_mh1ytpiTP85r5JhXUcX4.jpeg'
  ]
);

-- ── TESTS ────────────────────────────────────────────────────────────
INSERT INTO tests (slug, name, description, preparation, sample_type, tat_hours, price, mrp, is_package, concern_tags, sort_weight) VALUES
-- Thyroid
('tsh', 'Thyroid Stimulating Hormone (TSH)',
  'Measures TSH levels to assess thyroid gland function. Used to screen for hypothyroidism and hyperthyroidism.',
  'No special preparation required. Can be done at any time of day.',
  'blood', 12, 303, 450, false, ARRAY['thyroid','pcos-hormonal'], 100),

('free-t4', 'Thyroxine - Free (FT4)',
  'Measures free T4 hormone to evaluate thyroid function and monitor thyroid therapy.',
  'No special preparation required.',
  'blood', 12, 347, 500, false, ARRAY['thyroid'], 95),

('total-t4', 'Thyroxine - Total (TT4)',
  'Measures total T4 (bound + free) to assess overall thyroid hormone levels.',
  'No special preparation required.',
  'blood', 12, 303, 450, false, ARRAY['thyroid'], 90),

('free-t3', 'Triiodothyronine - Free (FT3)',
  'Measures free T3 to help diagnose hyperthyroidism and monitor treatment.',
  'No special preparation required.',
  'blood', 12, 347, 500, false, ARRAY['thyroid'], 85),

-- Diabetes
('hba1c', 'HbA1c (Glycated Haemoglobin)',
  'Reflects your average blood sugar over the past 2-3 months. Key marker for diabetes diagnosis and control.',
  'No fasting required.',
  'blood', 12, 299, 450, false, ARRAY['diabetes'], 100),

('fbs', 'Fasting Blood Sugar (FBS)',
  'Measures blood glucose after an overnight fast. Used to diagnose and monitor diabetes.',
  '8-10 hours fasting required. Water is allowed.',
  'blood', 6, 99, 150, false, ARRAY['diabetes'], 95),

('pp-sugar', 'Post-Prandial Blood Sugar (PPBS)',
  'Measures blood sugar 2 hours after a meal to assess glucose control.',
  'Blood drawn exactly 2 hours after a full meal.',
  'blood', 6, 99, 150, false, ARRAY['diabetes'], 90),

-- Heart Health
('lipid-profile', 'Lipid Profile',
  'Comprehensive panel measuring total cholesterol, LDL, HDL, triglycerides, and VLDL. Essential for cardiovascular risk assessment.',
  '10-12 hours fasting required. No alcohol for 48 hours before.',
  'blood', 12, 349, 550, true, ARRAY['heart-health'], 100),

-- Vitamins
('vitamin-d', 'Vitamin D (25-OH)',
  'Measures 25-hydroxyvitamin D, the main form of Vitamin D in blood. Low levels linked to bone, immune, and mood disorders.',
  'No special preparation required.',
  'blood', 24, 599, 900, false, ARRAY['vitamin-deficiency','hair-fall'], 100),

('vitamin-b12', 'Vitamin B12',
  'Measures cobalamin levels. Essential for nerve function, red blood cell formation, and DNA synthesis.',
  'No special preparation required.',
  'blood', 24, 399, 600, false, ARRAY['vitamin-deficiency','hair-fall'], 95),

-- Infections / Fever
('cbc', 'Complete Blood Count (CBC)',
  'Measures all blood cell types — RBC, WBC, platelets, haemoglobin, haematocrit. Primary screening test for infections, anaemia, and blood disorders.',
  'No special preparation required.',
  'blood', 6, 199, 350, true, ARRAY['fever-infections'], 100),

('crp', 'C-Reactive Protein (CRP)',
  'Measures inflammation marker. Elevated in bacterial infections, autoimmune conditions, and cardiovascular risk.',
  'No special preparation required.',
  'blood', 12, 299, 450, false, ARRAY['fever-infections','heart-health'], 90),

-- PCOS / Hormonal
('lh', 'Luteinizing Hormone (LH)',
  'Measures LH which triggers ovulation. Used in PCOS diagnosis and fertility workups.',
  'Blood drawn on day 2-3 of menstrual cycle for best results.',
  'blood', 24, 349, 500, false, ARRAY['pcos-hormonal'], 95),

('fsh', 'Follicle Stimulating Hormone (FSH)',
  'Regulates reproduction. Used to assess ovarian reserve and diagnose PCOS, menopause.',
  'Blood drawn on day 2-3 of menstrual cycle for best results.',
  'blood', 24, 349, 500, false, ARRAY['pcos-hormonal'], 90),

('testosterone', 'Testosterone (Total)',
  'Measures total testosterone. Elevated in PCOS; used to assess male hypogonadism.',
  'Morning sample preferred (7-10 AM) when levels are highest.',
  'blood', 24, 449, 650, false, ARRAY['pcos-hormonal','hair-fall'], 85),

-- Liver
('lft', 'Liver Function Test (LFT)',
  'Panel of 8 tests measuring liver enzymes (SGOT, SGPT, ALP, GGT), proteins, and bilirubin to assess liver health.',
  'No special preparation required. Avoid alcohol for 24 hours.',
  'blood', 12, 399, 600, true, ARRAY['liver-function'], 100),

-- Kidney
('kft', 'Kidney Function Test (KFT)',
  'Measures creatinine, urea, uric acid, and electrolytes to assess kidney filtration and health.',
  'Stay well hydrated. No special fasting required.',
  'blood', 12, 399, 600, true, ARRAY['kidney-health'], 100),

('creatinine', 'Serum Creatinine',
  'Key marker for kidney function. Elevated levels indicate impaired kidney filtration.',
  'No special preparation.',
  'blood', 6, 149, 200, false, ARRAY['kidney-health'], 90),

-- Cancer Screening
('psa', 'Prostate Specific Antigen (PSA)',
  'Screens for prostate cancer and monitors treatment. Recommended for men over 50.',
  'No ejaculation 48 hours before. No vigorous exercise before.',
  'blood', 24, 599, 900, false, ARRAY['cancer-screening'], 95),

-- Hair Fall
('iron-studies', 'Iron Studies (Serum Iron + TIBC + Ferritin)',
  'Complete iron panel to diagnose iron deficiency anaemia — a common cause of hair loss.',
  '8 hours fasting recommended.',
  'blood', 24, 699, 1050, true, ARRAY['hair-fall','vitamin-deficiency'], 85),

-- Venous Blood Gas
('venous-blood-gas', 'Venous Blood Gas',
  'Measures oxygen, carbon dioxide, and pH levels in venous blood. Used in critical care and respiratory assessments.',
  'No special preparation. Sample must be processed immediately.',
  'blood', 2, 1700, 2500, false, ARRAY['emergency'], 50);

-- ── PACKAGES (composite tests) ───────────────────────────────────────
-- Link lipid-profile sub-tests (conceptual — tracks what's included)
INSERT INTO test_components (package_id, test_id)
SELECT p.id, t.id FROM tests p, tests t
WHERE p.slug = 'lipid-profile' AND t.slug IN ('tsh') -- placeholder; expand with real sub-test slugs
LIMIT 0; -- skip for now — add real sub-tests when you expand the catalogue

-- ── DOCTORS ──────────────────────────────────────────────────────────
INSERT INTO doctors (name, photo_url, speciality, qualifications, experience_yrs, languages, bio, fee_video, fee_inperson, facility_id, accepts_video, accepts_inperson) VALUES

('Dr. Priya Sharma',
  'https://cdn.even.in/doctors/placeholder.jpg',
  'Dermatology',
  'MBBS, MD (Dermatology), Fellowship in Aesthetic Dermatology',
  12,
  ARRAY['English','Kannada','Hindi'],
  'Dr. Priya Sharma specialises in medical and cosmetic dermatology with 12 years of experience. Expert in acne, psoriasis, hair loss, and skin cancer screening.',
  499, 799,
  '11111111-1111-1111-1111-111111111111',
  true, true),

('Dr. Rajesh Kumar',
  'https://cdn.even.in/doctors/placeholder.jpg',
  'General Physician',
  'MBBS, MD (Internal Medicine)',
  8,
  ARRAY['English','Kannada','Telugu'],
  'Dr. Rajesh Kumar is a general physician with expertise in managing chronic conditions, infections, and preventive healthcare. Available for same-day video consults.',
  299, 499,
  '22222222-2222-2222-2222-222222222222',
  true, true),

('Dr. Ananya Reddy',
  'https://cdn.even.in/doctors/placeholder.jpg',
  'Obstetrics and Gynaecology (OB/GYN)',
  'MBBS, MS (OB/GYN), DNB',
  15,
  ARRAY['English','Kannada','Telugu'],
  'Dr. Ananya Reddy is a senior gynaecologist specialising in PCOS, fertility, antenatal care, and laparoscopic surgery. Over 2000 deliveries.',
  599, 999,
  '11111111-1111-1111-1111-111111111111',
  true, true),

('Dr. Suresh Menon',
  'https://cdn.even.in/doctors/placeholder.jpg',
  'Cardiology (Interventional)',
  'MBBS, MD (Cardiology), DM (Interventional Cardiology)',
  18,
  ARRAY['English','Kannada','Malayalam'],
  'Dr. Suresh Menon is an interventional cardiologist with expertise in angioplasty, heart failure management, and preventive cardiology. Performs 200+ procedures annually.',
  799, 1299,
  '11111111-1111-1111-1111-111111111111',
  true, true),

('Dr. Kavitha Nair',
  'https://cdn.even.in/doctors/placeholder.jpg',
  'Psychiatry',
  'MBBS, MD (Psychiatry)',
  10,
  ARRAY['English','Kannada','Malayalam'],
  'Dr. Kavitha Nair is a compassionate psychiatrist specialising in anxiety, depression, OCD, and ADHD. Offers evidence-based therapy combined with medication management.',
  599, 899,
  '11111111-1111-1111-1111-111111111111',
  true, false),

('Dr. Vikram Patel',
  'https://cdn.even.in/doctors/placeholder.jpg',
  'Orthopedics',
  'MBBS, MS (Orthopaedics), Fellowship in Joint Replacement',
  14,
  ARRAY['English','Kannada','Gujarati'],
  'Dr. Vikram Patel specialises in sports injuries, joint replacements, and spine disorders. Performed over 1500 orthopaedic surgeries.',
  499, 899,
  '22222222-2222-2222-2222-222222222222',
  true, true),

('Dr. Deepa Krishnan',
  'https://cdn.even.in/doctors/placeholder.jpg',
  'Paediatrics',
  'MBBS, MD (Paediatrics), Fellowship in Neonatology',
  11,
  ARRAY['English','Kannada','Tamil'],
  'Dr. Deepa Krishnan is a paediatrician and neonatologist providing comprehensive care for children from birth to 18 years. Special interest in developmental disorders.',
  399, 699,
  '33333333-3333-3333-3333-333333333333',
  true, true),

('Dr. Mohammed Asif',
  'https://cdn.even.in/doctors/placeholder.jpg',
  'Dietetics and nutrition',
  'MSc (Clinical Nutrition), Registered Dietitian, Certified Diabetes Educator',
  7,
  ARRAY['English','Kannada','Urdu'],
  'Mohammed Asif is a clinical dietitian specialising in diabetes nutrition, PCOS, weight management, and sports nutrition. Evidence-based, practical meal plans.',
  399, 599,
  '11111111-1111-1111-1111-111111111111',
  true, true);

-- ── SLOTS (next 7 days for each doctor) ──────────────────────────────
-- Video slots: 10am-1pm every 30 min
INSERT INTO slots (doctor_id, start_time, end_time, type, status)
SELECT
  d.id,
  (date_trunc('day', NOW() AT TIME ZONE 'Asia/Kolkata') AT TIME ZONE 'Asia/Kolkata')
    + (n || ' days')::INTERVAL
    + '10 hours'::INTERVAL
    + (s * 30 || ' minutes')::INTERVAL,
  (date_trunc('day', NOW() AT TIME ZONE 'Asia/Kolkata') AT TIME ZONE 'Asia/Kolkata')
    + (n || ' days')::INTERVAL
    + '10 hours'::INTERVAL
    + (s * 30 || ' minutes')::INTERVAL
    + '30 minutes'::INTERVAL,
  'video',
  'available'
FROM generate_series(1, 7) AS n
CROSS JOIN generate_series(0, 5) AS s
CROSS JOIN doctors d
WHERE d.accepts_video = true;

-- In-person slots: 4pm-6pm every 30 min
INSERT INTO slots (doctor_id, start_time, end_time, type, status)
SELECT
  d.id,
  (date_trunc('day', NOW() AT TIME ZONE 'Asia/Kolkata') AT TIME ZONE 'Asia/Kolkata')
    + (n || ' days')::INTERVAL
    + '16 hours'::INTERVAL
    + (s * 30 || ' minutes')::INTERVAL,
  (date_trunc('day', NOW() AT TIME ZONE 'Asia/Kolkata') AT TIME ZONE 'Asia/Kolkata')
    + (n || ' days')::INTERVAL
    + '16 hours'::INTERVAL
    + (s * 30 || ' minutes')::INTERVAL
    + '30 minutes'::INTERVAL,
  'inperson',
  'available'
FROM generate_series(1, 7) AS n
CROSS JOIN generate_series(0, 3) AS s
CROSS JOIN doctors d
WHERE d.accepts_inperson = true;

-- ── UPSELL RULES ─────────────────────────────────────────────────────
-- Rule 1: TSH in cart → suggest complete thyroid panel
INSERT INTO upsell_rules (trigger_test_ids, bundle_test_ids, label, discount_pct, priority)
SELECT
  ARRAY(SELECT id FROM tests WHERE slug IN ('tsh', 'free-t4')),
  ARRAY(SELECT id FROM tests WHERE slug IN ('tsh', 'free-t4', 'free-t3', 'total-t4')),
  'Complete Thyroid Panel',
  10,
  100;

-- Rule 2: FBS → suggest full diabetes panel
INSERT INTO upsell_rules (trigger_test_ids, bundle_test_ids, label, discount_pct, priority)
SELECT
  ARRAY(SELECT id FROM tests WHERE slug IN ('fbs', 'hba1c')),
  ARRAY(SELECT id FROM tests WHERE slug IN ('fbs', 'hba1c', 'pp-sugar')),
  'Complete Diabetes Panel',
  15,
  95;

-- Rule 3: Lipid profile → suggest heart health bundle
INSERT INTO upsell_rules (trigger_test_ids, bundle_test_ids, label, discount_pct, priority)
SELECT
  ARRAY(SELECT id FROM tests WHERE slug = 'lipid-profile'),
  ARRAY(SELECT id FROM tests WHERE slug IN ('lipid-profile', 'crp', 'creatinine')),
  'Heart Health Pack',
  10,
  90;

-- Rule 4: Vitamin D → suggest vitamin combo
INSERT INTO upsell_rules (trigger_test_ids, bundle_test_ids, label, discount_pct, priority)
SELECT
  ARRAY(SELECT id FROM tests WHERE slug = 'vitamin-d'),
  ARRAY(SELECT id FROM tests WHERE slug IN ('vitamin-d', 'vitamin-b12', 'iron-studies')),
  'Complete Vitamin Check',
  12,
  85;

-- Rule 5: LH/FSH → suggest full PCOS panel
INSERT INTO upsell_rules (trigger_test_ids, bundle_test_ids, label, discount_pct, priority)
SELECT
  ARRAY(SELECT id FROM tests WHERE slug IN ('lh', 'fsh', 'testosterone')),
  ARRAY(SELECT id FROM tests WHERE slug IN ('tsh', 'lh', 'fsh', 'testosterone', 'hba1c')),
  'Complete PCOS Panel',
  20,
  100;