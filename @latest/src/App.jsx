import React from 'react';
import NavBar from './Components/NavBar';
import Hero from './Components/hero';
import gsap from 'gsap';
import { ScrollTrigger, SplitText } from 'gsap/all';
import Cocktails from './Components/Cocktails';


gsap.registerPlugin(ScrollTrigger, SplitText);
const App = () => {
  return (
    
   <main>
     <NavBar />
     <Hero />
     {/* <div className="h-dvh bg-black" /> */}
     <Cocktails />
    </main>
  )
}

export default App