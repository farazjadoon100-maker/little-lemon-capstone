import About from '../components/About'
import usePageTitle from '../hooks/usePageTitle'

function AboutPage() {
  usePageTitle('About')
  return <About isPage />
}

export default AboutPage
