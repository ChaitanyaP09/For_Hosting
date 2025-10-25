import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Preloader from "./Components/Preloader";
import DisclaimerModal from "./Components/Disclaimer";
import ImageSlider from "./Components/Image";
import FoundersJourney from "./Components/journey";
import Careers from "./Components/Careers";
import Contact from "./Components/Contacts";
import BackToTopBtn from "./Components/BackToTopBtn";

// NEW imports
import SkillsGrid from "./Components/Skills/SKillsGrid";
import SkillDetail from "./Components/Skills/SKillDetail";

function App() {
  return (
    <Router>
      <Preloader />
      <DisclaimerModal />
      <Header />
      <div className="pt-20 lg:pt-24"></div>

      <Routes>
        <Route
          path="/"
          element={
            <div>
              <ImageSlider />
              <SkillsGrid /> {/* ✅ Inserted here */}
              <FoundersJourney />
              <Careers />
              <Contact />
            </div>
          }
        />
        <Route path="/skill/:id" element={<SkillDetail />} /> {/* ✅ Detail route */}
      </Routes>

      <Footer />
      <BackToTopBtn />
    </Router>
  );
}

export default App;