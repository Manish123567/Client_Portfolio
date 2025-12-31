// "use client";
// import React, {useEffect,useState} from 'react'





// const skillsData = [
//     { title: 'EC2', percent: '95' },
//     { title: 'VPC', percent: '70' },
//     { title: 'S3', percent: '90' },
//     { title: 'Route 53', percent: '70' },
//     { title: 'laaS', percent: '75' },
//     { title: 'Linux', percent: '80' },
//     { title: 'Firewall', percent: '90' },
//     { title: 'AWS Infra', percent: '80' },
//     { title: 'Switching', percent: '85' },
//     { title: 'Routing', percent: '90' },
//     { title: 'Nagios', percent: '85' },
//     { title: 'Zabbix', percent: '80' },
//     { title: 'G-PON', percent: '86' },
//   ];

// export default function skills() {

//     useEffect(() => {
//         const slider = document.querySelector('#slider');
    
//         const moveSlide = () => {
//           const max = slider.scrollWidth - slider.clientWidth;
//           const left = slider.clientWidth;
    
//           if (max === slider.scrollLeft) {
//             slider.scrollTo({ left: 0, behavior: 'smooth' });
//           } else {
//             slider.scrollBy({ left, behavior: 'smooth' });
//           }
    
//           setTimeout(moveSlide, 2000);
//         };
    
//         setTimeout(moveSlide, 2000);
//       }, []);
    
    
    
    
    
    
    
    
//       const [currentSkill, setCurrentSkill] = useState({
//         title: 'HTML',
//         percent: '95',
//       });
    
//       const circumference = 2 * 22 / 7 * 120;
    
//       const handleSkillClick = (skill) => {
//         setCurrentSkill(skill);
//       };
    




//   return (
//     <div>
     
// <main className="grid w-full min-h-screen text-gray-100 bg-gray-900 place-content-center" style={{
//                             backgroundImage: "/Images/port7.png", backgroundRepeat: 'no-repeat',
//                             backgroundSize: 'cover',
//                             backgroundPosition: 'center'
//                         }} >
                       
//       <section  id="slider" className="p-6 space-y-6 bg-gray-800 rounded-xl md:grid md:grid-cols-2 md:gap-4 sm:space-y-0">
//         <div className="grid grid-cols-2 gap-6">
//           {skillsData.map((skill) => (
//             <button
//               key={skill.title}
//               onClick={() => handleSkillClick(skill)}
//               className={`px-4 py-2 text-xl text-gray-100 transition bg-blue-600 rounded-md h-14 lg:w-44 w-36 hover:bg-blue-700 ${currentSkill.title === skill.title && 'font-bold ring-2 ring-yellow-400'}`}
//             >
//               {skill.title}
//             </button>   
//           ))}
//           <h1 className="font-center text-yellow-400">click buttons to check skills %</h1>
//         </div>


//         <div className="flex items-center justify-center">
       
//           <svg className="transform -rotate-90 w-72 h-72">
//             <circle cx="145" cy="145" r="120" stroke="currentColor" strokeWidth="30" fill="transparent" className="text-gray-700" /> 
//             <circle
//               cx="145"
//               cy="145"
//               r="120"
//               stroke="currentColor"
//               strokeWidth="30"
//               fill="transparent"
//               strokeDasharray={circumference}
//               strokeDashoffset={circumference - (currentSkill.percent / 100) * circumference}
//               className="text-yellow-400"
//             />
//           </svg>
//           <span className="absolute text-4xl font-bold">{`${currentSkill.percent}%`} Skill</span>
         
//         </div>
//       </section>
//     </main>
//     </div>
//   )
// }

"use client";
import React, { useEffect, useState } from 'react';

interface Skill {
  title: string;
  percent: string;
}

const skillsData: Skill[] = [
  { title: 'EC2', percent: '95' },
  { title: 'VPC', percent: '70' },
  { title: 'S3', percent: '90' },
  { title: 'Route 53', percent: '70' },
  { title: 'laaS', percent: '75' },
  { title: 'Linux', percent: '80' },
  { title: 'Firewall', percent: '90' },
  { title: 'AWS Infra', percent: '80' },
  { title: 'Switching', percent: '85' },
  { title: 'Routing', percent: '90' },
  { title: 'Nagios', percent: '85' },
  { title: 'Zabbix', percent: '80' },
  { title: 'G-PON', percent: '86' },
];

const Skills: React.FC = () => {
  const [currentSkill, setCurrentSkill] = useState<Skill>({
    title: 'HTML',
    percent: '95',
  });

  const circumference = 2 * 22 / 7 * 120;

  const handleSkillClick = (skill: Skill) => {
    setCurrentSkill(skill);
  };

  useEffect(() => {
    const slider = document.querySelector('#slider');

    const moveSlide = () => {
      const max = (slider as HTMLElement).scrollWidth - (slider as HTMLElement).clientWidth;
      const left = (slider as HTMLElement).clientWidth;

      if (max === (slider as HTMLElement).scrollLeft) {
        (slider as HTMLElement).scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        (slider as HTMLElement).scrollBy({ left, behavior: 'smooth' });
      }

      setTimeout(moveSlide, 2000);
    };

    setTimeout(moveSlide, 2000);
  }, []);

  return (
    <div>
      <main className="grid w-full min-h-screen text-gray-100 bg-gray-900 place-content-center" style={{
        backgroundImage: "/Images/port7.png", backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }} >

        <section id="slider" className="p-6 space-y-6 bg-gray-800 rounded-xl md:grid md:grid-cols-2 md:gap-4 sm:space-y-0">
          <div className="grid grid-cols-2 gap-6">
            {skillsData.map((skill) => (
              <button
                key={skill.title}
                onClick={() => handleSkillClick(skill)}
                className={`px-4 py-2 text-xl text-gray-100 transition bg-blue-600 rounded-md h-14 lg:w-44 w-36 hover:bg-blue-700 ${currentSkill.title === skill.title && 'font-bold ring-2 ring-yellow-400'}`}
              >
                {skill.title}
              </button>
            ))}
            <h1 className="font-center text-yellow-400">click buttons to check skills %</h1>
          </div>


          <div className="flex items-center justify-center">
            {/* <h2 className="text-3xl font-bold text-white text-center">Skills</h2> */}
            <svg className="transform -rotate-90 w-72 h-72">
              <circle cx="145" cy="145" r="120" stroke="currentColor" strokeWidth="30" fill="transparent" className="text-gray-700" />
              <circle
                cx="145"
                cy="145"
                r="120"
                stroke="currentColor"
                strokeWidth="30"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={circumference - (parseFloat(currentSkill.percent) / 100) * circumference}
                className="text-yellow-400"
              />
            </svg>
            <span className="absolute text-4xl font-bold">{`${currentSkill.percent}%`} Skill</span>

          </div>
        </section>
      </main>
    </div>
  );
};

export default Skills;
