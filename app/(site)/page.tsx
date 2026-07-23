import FadeIn from '@/components/ui/FadeIn'
import Hero from '@/components/home/Hero'
import PracticeAreas from '@/components/home/PracticeAreas'
import About from '@/components/home/About'
import Team from '@/components/home/Team'
import Articles from '@/components/home/Articles'
import ContactForm from '@/components/home/ContactForm'

export default function HomePage() {
  return (
    <>
      <Hero />
      <FadeIn><PracticeAreas /></FadeIn>
      <FadeIn><About /></FadeIn>
      <FadeIn><Team /></FadeIn>
      <FadeIn><Articles /></FadeIn>
      <FadeIn><ContactForm /></FadeIn>
    </>
  )
}
