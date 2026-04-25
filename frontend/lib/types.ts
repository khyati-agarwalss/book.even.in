export interface Test {
  id: string
  slug: string
  name: string
  description: string
  preparation: string
  sample_type: string
  tat_hours: number
  price: number
  mrp: number
  is_package: boolean
  concern_tags: string[]
  home_collection: boolean
  active: boolean
  sort_weight: number
  created_at: string
}

export interface Doctor {
  id: string
  name: string
  photo_url: string
  speciality: string
  qualifications: string
  experience_yrs: number
  languages: string[]
  bio: string
  fee_video: number
  fee_inperson: number
  facility_id: string
  facility_name: string
  accepts_video: boolean
  accepts_inperson: boolean
}

export interface Slot {
  id: string
  doctor_id: string
  start_time: string
  end_time: string
  type: string
  status: string
}

export interface Facility {
  id: string
  name: string
  address: string
  city: string
  pincode: string
  lat: number
  lng: number
  phone: string
  maps_url: string
  photos: string[]
}

export interface ConcernTag {
  slug: string
  label: string
  count: number
}

export interface UpsellBundle {
  rule_id: string
  label: string
  discount_pct: number
  tests: Test[]
  total_price: number
  discounted_price: number
}

export interface CartItem {
  test: Test
  quantity: number
}