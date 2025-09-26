import Skills from './Components/Skills'
import Banner from './Components/Banner'
import Contact from './Components/Contacts'
import Header from './Components/Header'
import Footer from './Components/Footer'
import BackToTopBtn from './Components/BackToTopBtn'
import './App.css'
import Careers from './Components/Careers'
import Preloader from './Components/Preloader'
import DisclaimerModal from './Components/Disclaimer'
import Movingcards from './Components/InfiniteMovingCardsDemo'
function App() {
  return (
    <div>
      <Preloader/>
      <DisclaimerModal/>
      <Header/>
      <Banner/>
      <Skills/>
      <Movingcards/>
      <Careers/>
      <Contact/>
      <Footer/>
      <BackToTopBtn/>
    </div>
  )
}

export default App
