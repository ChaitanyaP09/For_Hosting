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
import SliderDemo from './Components/sliderimpi'
import ImageSlider from './Components/Image'
import FoundersJourney from './Components/journey'
import { CardHoverEffectDemo } from './Components/card_hover_demo'

function App() {
  return (
    <div>
      <Preloader/>
      <DisclaimerModal/>
      <Header/>
      <div className="pt20 lg:pt-24"></div>
      {/* <SliderDemo/> */}
      <ImageSlider/>
      <CardHoverEffectDemo/>
      {/* <Movingcards/> */}
      <FoundersJourney/>
      {/* <Banner/> */}
      {/* <Skills/> */}
      <Careers/>
      <Contact/>
      <Footer/>
      <BackToTopBtn/>
    </div>
  )
}

export default App
