import Header from './components/Header'
import Main from './components/Main'
import Footer from './components/Footer'

// The router lives in main.jsx so tests can render <App /> inside a MemoryRouter.
function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <Main />
      <Footer />
    </>
  )
}

export default App
