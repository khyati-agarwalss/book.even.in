import { notFound }     from 'next/navigation'
import { getTest, getTests, getUpsellBundles } from '@/lib/api'
import type { Metadata } from 'next'
import { TestDetailClient } from './TestDetailClient'

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  try {
    const test = await getTest(slug)
    return {
      title: `${test.name} — Even Healthcare`,
      description: test.description,
    }
  } catch {
    return { title: 'Test Not Found — Even Healthcare' }
  }
}

export default async function TestDetailPage({ params }: Props) {
  const { slug } = await params

  let test
  try {
    test = await getTest(slug)
  } catch {
    notFound()
  }

  // Related tests (same concern)
  const relatedData = test.concern_tags?.length
    ? await getTests({ concern: test.concern_tags[0] }).catch(() => ({ tests: [] }))
    : { tests: [] }
  const related = (relatedData.tests ?? []).filter((t) => t.id !== test.id).slice(0, 4)

  // Upsell bundles for this test
  const upsellData = await getUpsellBundles([test.id]).catch(() => ({ bundles: [] }))
  const bundles = upsellData.bundles ?? []

  return <TestDetailClient test={test} related={related} bundles={bundles} />
}