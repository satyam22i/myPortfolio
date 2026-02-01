import React from 'react';

const Work = () => {
  // Data for your other projects from the screenshot
  const otherProjects = [
    {
      title: "Real-Time Location Tracker",
      description: "A geo-tracking app similar to Uber/Zomato. Tracks and displays live user location on a map with auto-refresh.",
      tech: ["Leaflet.js", "Node.js", "Express"]
    },
    {
      title: "Blogify",
      description: "A full-stack blogging platform where users can read and share articles. Built with clean UI and dynamic content rendering.",
      tech: ["HTML/CSS", "JavaScript", "Node.js"]
    },
    {
      title: "IPL Dashboard",
      description: "An interactive IPL stats dashboard visualizing match data and team performance in an engaging UI.",
      tech: ["MongoDB", "Express", "React", "Node.js"]
    }
  ];

  return (
    <section id="work" className="bg-white text-black pt-24 md:pt-32 pb-24 px-6">
      <div className="max-w-[1000px] mx-auto flex flex-col items-center">
        
      
        
        <div className="text-center flex flex-col items-center mb-32">
        
          <div className="mb-6">
             <span className="text-xl md:text-2xl font-bold tracking-tight text-gray-900">
               FlowTalk
             </span>
          </div>

         
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-[1.05] mb-8 max-w-4xl text-black">
            A Platform for <br />
            seamless real-time <br />
            conversations
          </h2>

      
          <p className="text-base md:text-lg text-gray-500 font-medium leading-relaxed max-w-2xl mb-16">
            From private messages to group chats, connecting needs to be instant. 
            See how I built a scalable real-time ecosystem using Socket.io and the MERN stack.
          </p>

         
          <div className="w-full max-w-4xl relative">
            <img 
              src="/flowtalk-mockup.png" 
              alt="FlowTalk App Interface" 
              className="w-full h-auto object-cover"
            />
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-20 bg-black/20 blur-[60px] -z-10 rounded-full"></div>
          </div>
        </div>


       
        
        <div className="w-full max-w-[1000px] text-left">
          <h3 className="text-2xl font-bold tracking-tight mb-12 border-b border-gray-100 pb-4">
            Other Notable Work
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {otherProjects.map((project, index) => (
              <div key={index} className="flex flex-col items-start group">
                
                <h4 className="text-xl font-extrabold tracking-tight mb-3 group-hover:opacity-70 transition-opacity">
                  {project.title}
                </h4>
                
              
                <p className="text-sm text-gray-500 leading-relaxed mb-4">
                  {project.description}
                </p>

                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-[10px] font-bold uppercase tracking-wider text-gray-400 border border-gray-200 px-2 py-1 rounded-md">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          
          
          <div className="mt-20 text-center border-t border-gray-100 pt-10">
            <a 
              href="https://github.com/satyam22i" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center text-lg md:text-xl font-bold text-gray-400 hover:text-black transition-colors group"
            >
              and many more on GitHub
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="ml-2 group-hover:translate-x-1 transition-transform">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Work;