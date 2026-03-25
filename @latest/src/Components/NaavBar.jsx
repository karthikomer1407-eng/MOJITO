// import React from 'react'
// import { navLinks } from '../../constants'

// const NaavBar = () => {
//      useGSAP(()=>{
//     const navTween = gsap.timeline({
//       scrollTrigger: {
//         trigger: 'nav',
//         start:'bottom top'
//     }
//     });   
//   return (
//     <header className="fixed top-0 left-0 w-full z-50 bg-black">
      
//       <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 text-white">
        
//         {/* Logo */}
//         <a href="#home" className="flex items-center gap-2">
//           <img src="/images/logo.png" alt="logo" className="w-7 h-7 object-contain" />
//           <p className="text-sm font-semibold tracking-wide">Velvet Pour</p>
//         </a> 

//         {/* Nav Links */}
//         <ul className="flex items-center gap-10 text-sm">
//           {navLinks.map((link)=>(
//             <li key={link.id}>
//               <a 
//                 href={`#${link.id}`} 
//                 className="relative hover:text-gray-300 transition duration-300"
//               >
//                 {link.title}

//                 {/* underline animation */}
//                 <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
//               </a>
//             </li>
//           ))}
//         </ul>

//       </div>

//     </header>
//   )
// }

// export default NaavBar;