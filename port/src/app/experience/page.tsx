"use client";
import React from 'react'
import { Slide } from "react-awesome-reveal";
// import img from "../../../public/Images/port8a.png"
// import Slide from 'react-reveal/Slide';

export default function experience() {

//   const onButtonClick = () => {
//     const pdfUrl = "Shailesh_Kumar_Yadav.pdf";
//     const link = document.createElement("a");
//     link.href = pdfUrl;
//     link.download = "document.pdf"; // specify the filename
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
// };

  return (
    <div>
      <section>
    <div className="bg-gray-900  text-white py-8" style={{
                            backgroundImage: "url('/Images/port8a.png')", backgroundRepeat: 'no-repeat',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center'
                        }} >
    <div className="container mx-auto flex flex-col items-start md:flex-row my-12 md:my-24">
      <div className="flex flex-col w-full sticky md:top-36 lg:w-1/3 mt-2 md:mt-12 px-8">
        <p className="ml-2 text-yellow-300 uppercase tracking-loose">Working timeline</p>
        <p className="text-4xl font-bold mb-2">Professional Experience</p>
        <p className="text-sm md:text-base text-gray-50 mb-4">
         Safeguarding Networks with Precision: A Network Security Engineer's Journey
        </p>
        {/* <a href="#"
        className="bg-transparent mr-auto hover:bg-yellow-300 text-yellow-300 hover:text-white rounded shadow hover:shadow-lg py-2 px-4 border border-yellow-300 hover:border-transparent">
        Explore Now</a> */}
        {/* <button onClick={onButtonClick} className="text-white hover:bg-yellow-400 hover:text-black inline-block px-[30px] py-[16px] bg-transparent border-2 rounded-full font-semibold text-[22px]">Download CV</button> */}
      </div>
      <div className="ml-0 md:ml-12 lg:w-2/3 sticky">
        <div className="container mx-auto w-full h-full">
          <div className="relative wrap overflow-hidden p-10 h-full">
            <div className="border-2-2 border-yellow-555 absolute h-full border"
              style={{right: "50%", border: "2px solid #FFC100", borderRadius: "1%"}}></div>
            <div className="border-2-2 border-yellow-555 absolute h-full border"
              style={{left: "50%", border: "2px solid #FFC100", borderRadius: "1%"}}></div>
            <div className="mb-8 flex justify-between flex-row-reverse items-center w-full left-timeline">
              <div className="order-1 w-5/12"></div>
              <div className="order-1 w-5/12 lg:px-3 py-4 text-right">
              <Slide direction="left" triggerOnce>
                <p className="mb-3 text-base text-yellow-300">2011 - 2011</p>
                <h4 className="mb-3 font-bold text-lg md:text-2xl">TECHNICAL SUPPORT ENGINEER<br/><span className="text-sm md:text-lg font-semibold font-serif">(Sai Info System india Limited)</span></h4>
                <p className="text-sm md:text-base leading-snug text-gray-50 text-opacity-100 lg:text-justify">
               
                Expert in IBM System-X 3400 Servers, Windows OS deployment via Norton Ghost, and antivirus management (McAfee, Quick Heal, Kaspersky). Proficient in domain user security policies, network printers, and Microsoft Office troubleshooting. Skilled in remote app installation, profile management, and OS repair.
              
               </p>
                {/* <ul className="list-disc">
                  <li>Hardware Troubleshooting: Installed, configured, and managed System-X IBM 3400 Servers, Desktops, Windows XP using Norton Ghost 12.0.</li>
                </ul> */}
                 </Slide>
              </div>
            </div>
            <div className="mb-8 flex justify-between items-center w-full right-timeline">
              <div className="order-1 w-5/12"></div>
              <div className="order-1  w-5/12 lg:px-3 py-4 text-left">
                <Slide direction="right" triggerOnce>
                <p className="mb-3 text-base text-yellow-300">2011- 2013</p>
                <h4 className="mb-3 font-bold text-lg md:text-2xl">SYSTEM ADMINISTRATOR <br/><span className="text-sm md:text-lg font-semibold font-serif">(Digitech Computer System)</span></h4>
                <p className="text-sm md:text-base leading-snug text-gray-50 text-opacity-100 lg:text-justify">
                IT Infrastructure Management:
Installed and managed mail servers, conducted postmaster responsibilities including mail recovery and monitoring. Oversaw thin client setups, antivirus deployment, Windows patches, and AD/GPO administration.
                </p>
                <p className="text-sm md:text-base leading-snug text-gray-50 text-opacity-100 lg:text-justify">Network and System Administration:
Configured and troubleshooted Microsoft Office, routers (Cisco 1700, D-link), firewalls, and Polycom-Hdx 7000. Managed user profiles, network printers, and security policies, ensuring seamless operation of diverse hardware and software components.</p>
</Slide>
              </div>
            </div>
            <div className="mb-8 flex justify-between flex-row-reverse items-center w-full left-timeline">
              <div className="order-1 w-5/12"></div>
              <div className="order-1 w-5/12 lg:px-3 py-4 text-right">
              <Slide direction="left" triggerOnce>
                <p className="mb-3 text-base text-yellow-300"> 2013 - 2018</p>
                <h4 className="mb-3 font-bold text-lg md:text-2xl">SR.TECHNICAL SUPPORT EXECUTIVE <br/><span className="text-sm md:text-lg font-semibold font-serif">(Pentacle IT Solution)</span></h4>
                <p className="text-sm md:text-base leading-snug text-gray-50 text-opacity-100 lg:text-justify">
                Expertly deployed Cyberoam & Sophos XG firewalls, implementing robust Remote Access Solutions (IPsec VPN, L2TP, SSL VPN) while troubleshooting diverse networking issues.
                </p>
                <p className="text-sm md:text-base leading-snug text-gray-50 text-opacity-100 lg:text-justify">Proficiently managed Active Directory, enforced Server 2012 domain user security policies, configured Hyper-V, VMware, and orchestrated wireless networks with HP clustered access points for seamless client connectivity.</p>
             </Slide>
              </div>
            </div>

            <div className="mb-8 flex justify-between items-center w-full right-timeline">
              <div className="order-1 w-5/12"></div>

              <div className="order-1  w-5/12 lg:px-3 py-4">
              <Slide direction="right" triggerOnce>
                <p className="mb-3 text-base text-yellow-300">2019 - Present
</p>
                <h4 className="mb-3 font-bold  text-lg md:text-2xl text-left">TECHNICAL CONSULTANT <br/><span className="text-sm md:text-lg font-semibold font-serif">(Nirihums Tech PVT LTD
)</span></h4>
                <p className="text-sm md:text-base leading-snug text-gray-50 text-opacity-100 lg:text-justify">
                LAN Design & Deployment:
Led LAN configuration for central facility, optimizing connectivity and ensuring an optimal user experience. Managed switches, firewalls, and Windows Active Directory.
                </p>
                <p className="text-sm md:text-base leading-snug text-gray-50 text-opacity-100 lg:text-justify">Access Control & Security:
Administered user access privileges, implemented access policies, and secured internet services using G-PON technology. Configured Windows hypervisor and Linux virtualization for enhanced system functionality.</p>
              </Slide>
              </div>
            </div>
          </div>
          <img className="mx-auto -mt-36 md:-mt-36" src="https://user-images.githubusercontent.com/54521023/116968861-ef21a000-acd2-11eb-95ac-a34b5b490265.png" />
        </div>
      </div>
    </div>
  </div>
  </section>

    </div>
  )
}
