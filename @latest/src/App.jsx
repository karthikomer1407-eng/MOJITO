import React from 'react';
import NavBar from './Components/NavBar';
import Hero from './Components/hero';
import gsap from 'gsap';
import { ScrollTrigger, SplitText } from 'gsap/all';


gsap.registerPlugin(ScrollTrigger, SplitText);
const App = () => {
  return (
    
   <main>
     <NavBar />
     <Hero />
     
    </main>
  )
}

export default App