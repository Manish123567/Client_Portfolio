"use client";
import React,  { useState, useEffect } from 'react'
// import Link from 'next/link';
// import img from "../../public/Images/port7a.png"
import { Link, animateScroll as scroll } from 'react-scroll'
import { Fade } from "react-awesome-reveal";
// import photo from "../../public/Images/photo.png"



export default function home() {

    // const onButtonClick = () => {
    //     const pdfUrl = "Shailesh_Kumar_Yadav.pdf";
    //     const link = document.createElement("a");
    //     link.href = pdfUrl;
    //     link.download = "document.pdf"; // specify the filename
    //     document.body.appendChild(link);
    //     link.click();
    //     document.body.removeChild(link);
    // };


    const [isVisible, setIsVisible] = useState(false);

    const handleScroll = () => {
        const scrollY = window.scrollY;
        const triggerHeight = 200; // Adjust this value based on when you want the button to appear
    
        setIsVisible(scrollY > triggerHeight);
      };
    
      const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
    
      useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => {
          window.removeEventListener('scroll', handleScroll);
        };
      }, []);




  return (
    <div>
     
       <header className="bg-white shadow border-t-4 border-indigo-600">
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                
                    <div>
                    
                        <a className="flex items-center text-gray-800 hover:text-indigo-600" href="#">
                            <svg className="h-6 w-6 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                            </svg>
                            
                            <span className="mx-3 font-medium text-sm md:text-base">Shailesh Kumar Yadav</span>
                            
                        </a>
                    </div>
                    
                    <div className="flex items-center -mx-2">
                        <a className="flex items-center mx-2 text-gray-800 hover:text-indigo-600" href="https://www.facebook.com/shailesh.yadav.391" >
                        <svg xmlns="http://www.w3.org/2000/svg" className="fill-current" x="0px" y="0px" width="25" height="25" viewBox="0 0 50 50">
    <path d="M25,3C12.85,3,3,12.85,3,25c0,11.03,8.125,20.137,18.712,21.728V30.831h-5.443v-5.783h5.443v-3.848 c0-6.371,3.104-9.168,8.399-9.168c2.536,0,3.877,0.188,4.512,0.274v5.048h-3.612c-2.248,0-3.033,2.131-3.033,4.533v3.161h6.588 l-0.894,5.783h-5.694v15.944C38.716,45.318,47,36.137,47,25C47,12.85,37.15,3,25,3z"></path>
</svg>
                        </a>

                        <a className="flex items-center mx-2 text-gray-800 hover:text-indigo-600" href="https://www.linkedin.com/in/shailesh-yadav-shailesh-vanshraj-a14985b5/">
                        <svg xmlns="http://www.w3.org/2000/svg" className="fill-current" x="0px" y="0px" width="25" height="25" viewBox="0 0 50 50">
    <path d="M41,4H9C6.24,4,4,6.24,4,9v32c0,2.76,2.24,5,5,5h32c2.76,0,5-2.24,5-5V9C46,6.24,43.76,4,41,4z M17,20v19h-6V20H17z M11,14.47c0-1.4,1.2-2.47,3-2.47s2.93,1.07,3,2.47c0,1.4-1.12,2.53-3,2.53C12.2,17,11,15.87,11,14.47z M39,39h-6c0,0,0-9.26,0-10 c0-2-1-4-3.5-4.04h-0.08C27,24.96,26,27.02,26,29c0,0.91,0,10,0,10h-6V20h6v2.56c0,0,1.93-2.56,5.81-2.56 c3.97,0,7.19,2.73,7.19,8.26V39z"></path>
</svg>
                        </a>

                        <a className="flex items-center mx-2 text-gray-800 hover:text-indigo-600" href="https://github.com/shaileshlkogit/shaileshlkogit">
                            <svg className="h-5 w-5 sm:h-6 sm:w-6 fill-current" xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'>
                                <path d='M256,32C132.3,32,32,134.9,32,261.7c0,101.5,64.2,187.5,153.2,217.9a17.56,17.56,0,0,0,3.8.4c8.3,0,11.5-6.1,11.5-11.4,0-5.5-.2-19.9-.3-39.1a102.4,102.4,0,0,1-22.6,2.7c-43.1,0-52.9-33.5-52.9-33.5-10.2-26.5-24.9-33.6-24.9-33.6-19.5-13.7-.1-14.1,1.4-14.1h.1c22.5,2,34.3,23.8,34.3,23.8,11.2,19.6,26.2,25.1,39.6,25.1a63,63,0,0,0,25.6-6c2-14.8,7.8-24.9,14.2-30.7-49.7-5.8-102-25.5-102-113.5,0-25.1,8.7-45.6,23-61.6-2.3-5.8-10-29.2,2.2-60.8a18.64,18.64,0,0,1,5-.5c8.1,0,26.4,3.1,56.6,24.1a208.21,208.21,0,0,1,112.2,0c30.2-21,48.5-24.1,56.6-24.1a18.64,18.64,0,0,1,5,.5c12.2,31.6,4.5,55,2.2,60.8,14.3,16.1,23,36.6,23,61.6,0,88.2-52.4,107.6-102.3,113.3,8,7.1,15.2,21.1,15.2,42.5,0,30.7-.3,55.5-.3,63,0,5.4,3.1,11.5,11.4,11.5a19.35,19.35,0,0,0,4-.4C415.9,449.2,480,363.1,480,261.7,480,134.9,379.7,32,256,32Z'/>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </header>

      
        {/* <!-- component -->
<!-- Create By Joker Banny | Design From Figma: By ABM --> */}
<div className="flex pb-20 bg-gray-900"  style={{
                            backgroundImage: "url('/Images/port7a.png')", backgroundRepeat: 'no-repeat',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center'
                        }} >
  <div className="mx-auto text-wrap ">
    <div className="mx-auto mb-[40px] mt-[98px] h-[213px] w-[213px] overflow-hidden rounded-full bg-gradient-to-tr from-blue-500 to-yellow-400 ">
      <img src="/Images/photo.png" alt="" />
    </div>
    <Fade direction="down" triggerOnce delay={200}>
    <h1 className="max-w-5xl mx-auto text-center text-[55px] font-extrabold text-yellow-400">
     SHAILESH KUMAR YADAV<br/>
      <span className="text-yellow-400 font-serif">(Network Security Engineer)  </span>
    </h1>
    </Fade>
    <Fade direction="down" triggerOnce >
    <p className="mx-auto mt-[40px] mb-[54px] text-sm md:text-xl font-semibold text-white text-center max-w-xl p-3">Welcome to my portfolio! I am a dedicated and experienced Network Security Engineer with a passion for building robust and secure communication infrastructures. With a decade of expertise in network administration, firewall security, and specialized skills in AWS networking, I am committed to creating seamless and innovative solutions for the digital age.</p>
</Fade>
<div className="text-center">
<Link activeClass="active"
            to="contact"
            spy={true}
            smooth={true}
            offset={-70}
            duration={500} className="text-gray-800 inline-block px-[30px] py-[16px]  mr-[18px] bg-yellow-400 rounded-full font-semibold text-[22px]     transition ease-in-out  hover:-translate-y-1 hover:scale-110 hover:bg-yellow-300 duration-300"> Get In Touch </Link>
        <button className="text-yellow-400 border-yellow-400 inline-block px-[30px] py-[16px] bg-transparent border-2 rounded-full font-semibold text-[22px]"> <a
     href="/ShaileshKumarYadav.pdf"
     download="ShaileshKumarYadav.pdf"
     >Download CV </a></button>
     {/* <button  className="text-yellow-400 border-yellow-400 inline-block px-[30px] py-[16px] bg-transparent border-2 rounded-full font-semibold text-[22px] hover:bg-blue-500 hover:border-white hover:text-white"> 
     Download CV</button> */}
</div>
  </div>


  <button
      onClick={scrollToTop}
      className={`fixed bottom-4 right-4 p-3 animate-bounce bg-blue-600 text-white rounded-full shadow-lg transition-opacity ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <img  width="24" height="24" src="https://img.icons8.com/ios-filled/50/FAB005/chevron-up.png" alt="chevron-up"/>
    </button>
</div>

















        <section className="bg-gray-800 pattern py-40">
            <div className="max-w-5xl px-6 mx-auto text-center">
                <h2 className="text-4xl font-bold text-white">About Me</h2>

                <p className="text-gray-400 mt-4 text-sm md:text-base">I am a qualified and professional Network Security Engineer with ten years of experience in Network administration and Firewall security. Additionally, I bring expertise as an AWS Network Engineer, highly experienced in implementing software solutions and designing secure AWS networks. My skills extend to maintaining networks through the entire process: from planning and implementation to testing and upscaling AWS cloud infrastructure. With a strong creative and analytical mindset, I am passionate about creating a safer, more autonomous cloud environment for companies. As a team player with an eye for detail, I am dedicated to leveraging my skills to contribute effectively in both traditional network administration and cutting-edge AWS environments.</p>
            </div>
        </section>

    </div>
  )
}
