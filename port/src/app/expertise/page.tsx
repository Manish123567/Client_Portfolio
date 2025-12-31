import React from 'react'
import Image from 'next/image'
// import img from "../../../public/Images/automationO.png"
// import img1 from "../../../public/Images/networkO.png"
// import img2 from "../../../public/Images/firewallO.png"

export default function expertise() {
  return (
    <div className="bg-gray-800 pattern px-4 min-h-screen">
    <h2 className="text-4xl font-bold text-white py-8 text-center">Industry Expertise</h2>
      <div className="flex flex-wrap lg:flex-nowrap  w-full items-center justify-center">
  <div className="flex w-[500px] max-w-3xl flex-col rounded bg-gradient-to-r from-gray-900 via-blue-900 to-blue-500 py-12 px-6 text-slate-200 m-3      transition ease-in-out delay-150  hover:-translate-y-1 hover:scale-110 hover:bg-indigo-500 duration-300">
    <h2 className="mb-2 font-serif text-2xl text-center">Automation</h2>
     {/* <p className="mb-12">
      Complete actions to unlock new features along the way.<br />
      On average, completed pages get 30% more traffic.
    </p> */} 
    <Image className="bg-gray-300 h-56 w-full rounded-lg shadow-md bg-cover bg-center " src="/Images/automation.png" alt="" width={100} height={100} unoptimized></Image>
    <div className="mb-2 flex gap-2 pt-7">
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-yellow-600"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-yellow-500"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-yellow-400"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-yellow-300"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-yellow-200"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-yellow-200"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-yellow-100"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-green-100"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-gray-900"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-gray-900"></span>
    </div>
    <small className="text-yellow-400">80% expertise</small>
  </div>



  <div className="flex  w-[500px] max-w-3xl flex-col rounded bg-gradient-to-r from-gray-900 via-blue-900 to-blue-500 py-12 px-6 text-slate-200 m-3      transition ease-in-out delay-150  hover:-translate-y-1 hover:scale-110 hover:bg-indigo-500 duration-300">
    <h2 className="mb-2 font-serif text-2xl text-center">Networking and System
administration</h2>
    {/* <p className="mb-12">
      Complete actions to unlock new features along the way.<br />
      On average, completed pages get 30% more traffic.
    </p> */}

    <Image className="bg-gray-300 h-56 w-full rounded-lg shadow-md bg-cover bg-center " src="/Images/network.png" alt="" width={100} height={100} unoptimized></Image>
    <div className="mb-2 flex gap-2 pt-7">
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-yellow-600"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-yellow-500"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-yellow-400"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-yellow-300"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-yellow-300"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-yellow-200"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-yellow-200"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-yellow-100"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-green-100"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-gray-900"></span>
    </div>
    <small className="text-yellow-400">90% expertise</small>
  </div>


  <div className="flex w-[500px] max-w-3xl flex-col rounded bg-gradient-to-r from-gray-900 via-blue-900 to-blue-500 py-12 px-6 text-slate-200 m-3      transition ease-in-out delay-150  hover:-translate-y-1 hover:scale-110 hover:bg-indigo-500 duration-300">
    <h2 className="mb-2 font-serif text-2xl text-center">Firewalls/UTM devices</h2>
    {/* <p className="mb-12">
      Complete actions to unlock new features along the way.<br />
      On average, completed pages get 30% more traffic.
    </p> */}

    <Image className="bg-gray-300 h-56 w-full rounded-lg shadow-md bg-cover bg-center " src="/Images/firewall.png" alt="" width={100} height={100} unoptimized ></Image>
    <div className="mb-2 flex gap-2 pt-7">
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-yellow-600"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-yellow-500"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-yellow-400"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-yellow-300"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-yellow-300"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-yellow-200"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-yellow-200"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-yellow-100"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-green-100"></span>
      <span className="mb-2 h-[15px] flex-1 rounded-xl bg-gray-900"></span>
    </div>
    <small className="text-yellow-400">90% expertise</small>
  </div>
</div>

    </div>
  )
}
