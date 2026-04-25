const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

async function get<T>(path: string, params?: Record<string, string>): Promise<T> {
  const url = new URL(`${BASE}${path}`)
  if (params) {
    Object.entries(params).forEach(([k, v]) => v && url.searchParams.set(k, v))
  }
  const res = await fetch(url.toString(), { next: { revalidate: 60 } })
  if (!res.ok) throw new Error(`API error: ${res.status}`)
  return res.json()
}

async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    cache: 'no-store',
  })
  if (!res.ok) throw new Error(`API error: ${res.status}`)
  return res.json()
}

// Tests
export const getTests = (params?: Record<string, string>) =>
  get<{ tests: import('./types').Test[]; total: number }>('/api/tests', params)

export const getTest = (slug: string) =>
  get<import('./types').Test>(`/api/tests/${slug}`)

export const getConcerns = () =>
  get<{ concerns: import('./types').ConcernTag[] }>('/api/concerns')

export const getUpsellBundles = (testIds: string[]) =>
  post<{ bundles: import('./types').UpsellBundle[] }>('/api/cart/upsell', { test_ids: testIds })

// Doctors
export const getDoctors = (params?: Record<string, string>) =>
  get<{ doctors: import('./types').Doctor[]; total: number }>('/api/doctors', params)

export const getDoctor = (id: string) =>
  get<import('./types').Doctor>(`/api/doctors/${id}`)

export const getDoctorSlots = (id: string, type?: string) =>
  get<{ slots: import('./types').Slot[] }>(`/api/doctors/${id}/slots`, type ? { type } : undefined)

export const getSpecialities = () =>
  get<{ specialities: string[] }>('/api/specialities')

// Facilities
export const getFacilities = () =>
  get<{ facilities: import('./types').Facility[] }>('/api/facilities')