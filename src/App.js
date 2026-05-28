import Baner from "../src/page/Baner"
import Header from "../src/page/Header"
import Hero from "../src/page/Hero"
import Slider from "../src/page/Slider"
import Section from "../src/page/Section"
import Sect from "../src/page/Section-2"
import Design from "../src/page/Design"
import Video from "../src/page/Video"
import Reviews from "../src/page/Reviews"
import Footer from "../src/page/Footer"

function App() {
  return (
    <div className="App">
      <Baner/>
      <Header/>
      <Hero/>
      <Slider/>
      <Section/>
      <Sect/>
      <Design/>
      <Video/>
      <Reviews/>
      <Footer/>
    </div>
  );
}

export default App;
