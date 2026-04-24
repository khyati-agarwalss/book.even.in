package model

import "time"

type Facility struct {
	ID        string    `json:"id"`
	Name      string    `json:"name"`
	Address   string    `json:"address"`
	City      string    `json:"city"`
	Pincode   string    `json:"pincode"`
	Lat       float64   `json:"lat"`
	Lng       float64   `json:"lng"`
	Phone     string    `json:"phone"`
	MapsURL   string    `json:"maps_url"`
	Photos    []string  `json:"photos"`
	Active    bool      `json:"active"`
	CreatedAt time.Time `json:"created_at"`
}

type Test struct {
	ID             string    `json:"id"`
	Slug           string    `json:"slug"`
	Name           string    `json:"name"`
	Description    string    `json:"description"`
	Preparation    string    `json:"preparation"`
	SampleType     string    `json:"sample_type"`
	TATHours       int       `json:"tat_hours"`
	Price          float64   `json:"price"`
	MRP            float64   `json:"mrp"`
	IsPackage      bool      `json:"is_package"`
	ConcernTags    []string  `json:"concern_tags"`
	HomeCollection bool      `json:"home_collection"`
	Active         bool      `json:"active"`
	SortWeight     int       `json:"sort_weight"`
	CreatedAt      time.Time `json:"created_at"`
}

type Doctor struct {
	ID              string   `json:"id"`
	Name            string   `json:"name"`
	PhotoURL        string   `json:"photo_url"`
	Speciality      string   `json:"speciality"`
	Qualifications  string   `json:"qualifications"`
	ExperienceYrs   int      `json:"experience_yrs"`
	Languages       []string `json:"languages"`
	Bio             string   `json:"bio"`
	FeeVideo        float64  `json:"fee_video"`
	FeeInPerson     float64  `json:"fee_inperson"`
	FacilityID      string   `json:"facility_id"`
	FacilityName    string   `json:"facility_name,omitempty"`
	AcceptsVideo    bool     `json:"accepts_video"`
	AcceptsInPerson bool     `json:"accepts_inperson"`
}

type Slot struct {
	ID        string    `json:"id"`
	DoctorID  string    `json:"doctor_id"`
	StartTime time.Time `json:"start_time"`
	EndTime   time.Time `json:"end_time"`
	Type      string    `json:"type"`
	Status    string    `json:"status"`
}

type UpsellRule struct {
	ID             string   `json:"id"`
	TriggerTestIDs []string `json:"trigger_test_ids"`
	BundleTestIDs  []string `json:"bundle_test_ids"`
	Label          string   `json:"label"`
	DiscountPct    int      `json:"discount_pct"`
	Priority       int      `json:"priority"`
}

type UpsellBundle struct {
	RuleID         string  `json:"rule_id"`
	Label          string  `json:"label"`
	DiscountPct    int     `json:"discount_pct"`
	Tests          []Test  `json:"tests"`
	TotalPrice     float64 `json:"total_price"`
	DiscountedPrice float64 `json:"discounted_price"`
}

// Request/Response DTOs

type ListTestsResponse struct {
	Tests  []Test `json:"tests"`
	Total  int    `json:"total"`
}

type ListDoctorsResponse struct {
	Doctors []Doctor `json:"doctors"`
	Total   int      `json:"total"`
}

type ConcernTag struct {
	Slug  string `json:"slug"`
	Label string `json:"label"`
	Count int    `json:"count"`
}