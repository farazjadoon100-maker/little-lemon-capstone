import Hero from '../components/Hero'
import Specials from '../components/Specials'
import Testimonials from '../components/Testimonials'
import About from '../components/About'
import usePageTitle from '../hooks/usePageTitle'

function HomePage() {
  usePageTitle('Mediterranean Restaurant in Chicago')

  return (
    <>
      <Hero />
      <Specials />
      <Testimonials />
      <About />
    </>
  )
}

export default HomePage
