import React from 'react'
import "./certificates.css"
// import { Link } from 'react-scroll'
import Link from 'next/link'

export default function certificates() {

   


  return (
   
    <div>
     <main className="font-sans bg-white" >
     <div className="flex min-h-screen items-center justify-center  bg-gray-800 pattern font-bold text-white" >
  <div className=" text-center space-y-12">
      <div className="text-center text-5xl font-bold">
     
        Certification which i obtained: 
      
        <div className="relative inline-grid grid-cols-1 grid-rows-1 gap-12 overflow-hidden text-yellow-300">
        <span className="animate-word col-span-full row-span-full">CCNA</span>
        <span className="animate-word-delay-1 col-span-full row-span-full">MCP</span>
        <span className="animate-word-delay-2 col-span-full row-span-full">Sophos</span>
        <span className="animate-word-delay-3 col-span-full row-span-full">AWS</span>
        <span className="animate-word-delay-4 col-span-full row-span-full">HCE</span>
        </div>
    </div>
    <p className=" text-white">
        Want to hire me for work ping me <a className="underline text-yellow-300 hover:text-blue-500" href="mailto:shailesh.vanshraj@live.com">mail here    </a>or  <Link href="/contact/page.tsx"  className="underline text-yellow-300 hover:text-blue-500" >contact</Link>
    </p>
  </div>
</div>   
</main> 
    </div>
  )
}






// import React from 'react';
// import { Link } from 'react-scroll';

// import './certificates.css'; // Import your CSS file

// export default function Certificates() {
//   return (
//     <div className="bg-white font-sans">
//       <div className="flex min-h-screen items-center justify-center bg-gray-800 pattern font-bold text-white overflow-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-thumb-hover:gray-500 scrollbar-track-gray-200">
//         <div className="text-center space-y-12">
//           <div className="text-center text-5xl font-bold">
//             Certification which I obtained:
//             <div className="relative inline-grid grid-cols-1 grid-rows-1 gap-12 overflow-hidden text-yellow-300">
//               <span className="animate-word col-span-full row-span-full">CCNA</span>
//               <span className="animate-word-delay-1 col-span-full row-span-full">MCP</span>
//               <span className="animate-word-delay-2 col-span-full row-span-full">Sophos</span>
//               <span className="animate-word-delay-3 col-span-full row-span-full">AWS</span>
//               <span className="animate-word-delay-4 col-span-full row-span-full">HCE</span>
//             </div>
//           </div>
//           <p className="text-white">
//             Want to hire me for work? Ping me{' '}
//             <a className="underline text-yellow-300 hover:text-blue-500" href="mailto:shailesh.vanshraj@live.com">
//               mail here
//             </a>{' '}
//             or{' '}
//             <Link to="contact" spy={true} smooth={true} duration={1000}>
//               <a className="underline text-yellow-300 hover:text-blue-500" href="#">
//                 contact
//               </a>
//             </Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }
