import React from 'react';

const Highlights = () => {
  return (
    <section id="highlights" className="bg-white text-black py-20 px-8 md:px-12">
      <div className="max-w-[1200px] mx-auto">
        
       
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12 items-start">

         
          <div className="flex flex-col items-start">
          
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-black mb-4">
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M12 2.5c4 0 7.5 2.5 7.5 9.5S16 21.5 12 21.5 4.5 19 4.5 12 8 2.5 12 2.5z"></path>
              <path d="M12 2.5c-4 0-7.5 2.5-7.5 9.5S8 21.5 12 21.5s7.5-2.5 7.5-9.5S16 2.5 12 2.5z" transform="rotate(60 12 12)"></path>
              <path d="M12 2.5c-4 0-7.5 2.5-7.5 9.5S8 21.5 12 21.5s7.5-2.5 7.5-9.5S16 2.5 12 2.5z" transform="rotate(120 12 12)"></path>
            </svg>
            
            
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight mb-4">
              MERN & PERN <br />
              Stack Specialist
            </h2>
            
            <p className="text-gray-500 font-medium text-base leading-relaxed max-w-xs">
              Building scalable web applications with MongoDB, PostgreSQL, Express, React, and Node.js.
            </p>
          </div>

         
          <div className="flex flex-col items-start">
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-black mb-3">
              <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
              <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
              <line x1="6" y1="6" x2="6.01" y2="6"></line>
              <line x1="6" y1="18" x2="6.01" y2="18"></line>
            </svg>
            
            <h3 className="text-lg font-bold tracking-tight mb-2">
              Robust Backend <br /> Architecture
            </h3>
            
            <p className="text-sm text-gray-500 leading-relaxed">
              Developing secure RESTful APIs and microservices using Node.js and Express.
            </p>
          </div>

          <div className="flex flex-col items-start">
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-black mb-3">
              <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
              <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
              <path d="M3 5v14c0 1.66 4 3 9 3s 9-1.34 9-3V5"></path>
            </svg>
            
            <h3 className="text-lg font-bold tracking-tight mb-2">
              Advanced Data <br /> Management
            </h3>
            
            <p className="text-sm text-gray-500 leading-relaxed">
              Designing complex schemas and optimizing queries in MongoDB and PostgreSQL.
            </p>
          </div>

      
          <div className="flex flex-col items-start">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-black mb-3">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="3" y1="9" x2="21" y2="9"></line>
              <line x1="9" y1="21" x2="9" y2="9"></line>
            </svg>
            
            <h3 className="text-lg font-bold tracking-tight mb-2">
              Modern Frontend <br /> Experiences
            </h3>
            
            <p className="text-sm text-gray-500 leading-relaxed">
              Creating responsive, high-performance interfaces with React and Tailwind CSS.
            </p>
          </div>

           
           <div className="flex flex-col items-start lg:col-start-2">
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-black mb-3">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
            </svg>
            
            <h3 className="text-lg font-bold tracking-tight mb-2">
              Real-time <br /> Applications
            </h3>
            
            <p className="text-sm text-gray-500 leading-relaxed">
              Implementing live chat and notifications using Socket.io and WebSockets.
            </p>
          </div>

        
          <div className="flex flex-col items-start">
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-black mb-3">
              <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
            </svg>
            
            <h3 className="text-lg font-bold tracking-tight mb-2">
              Cloud & <br /> Deployment
            </h3>
            
            <p className="text-sm text-gray-500 leading-relaxed">
              Deploying and managing applications on AWS, Render, and Vercel.
            </p>
          </div>

          
           <div className="flex flex-col items-start">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-black mb-3">
               <polyline points="16 18 22 12 16 6"></polyline>
               <polyline points="8 6 2 12 8 18"></polyline>
            </svg>
            
            <h3 className="text-lg font-bold tracking-tight mb-2">
              Problem <br /> Solving
            </h3>
            
            <p className="text-sm text-gray-500 leading-relaxed">
              Efficient algorithms and data structures for optimized performance.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Highlights;