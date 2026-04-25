import { Hero }         from './components/home/Hero'
import { SocialProof }  from './components/home/SocialProof'
import { ConcernCards } from './components/home/ConcernCards'
import { TopTests }     from './components/home/TopTests'
import { StevenCTA }    from './components/home/StevenCTA'
import { TrustBar }     from './components/home/TrustBar'
import { getConcerns, getTests } from '@/lib/api'

export default async function HomePage() {
  // Fetch in parallel — server-side, zero client JS cost
  const [concernsData, testsData] = await Promise.allSettled([
    getConcerns(),
    getTests({ sort: 'popular' }),
  ])

  const concerns = concernsData.status === 'fulfilled' ? (concernsData.value.concerns ?? []) : []
  const tests    = testsData.status    === 'fulfilled' ? (testsData.value.tests ?? [])    : []

  return (
    <>
      <Hero />
      <SocialProof />
      <ConcernCards concerns={concerns} />
      <TopTests tests={tests} />
      <StevenCTA />
      <TrustBar />
    </>
  )
}