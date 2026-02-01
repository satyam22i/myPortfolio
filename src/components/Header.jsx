import React from 'react';

const Header = () => {
  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white flex flex-col items-center">

      <div className="fixed top-6 left-0 right-0 flex justify-center z-50">
        <nav className="bg-white px-8 py-4 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex items-center gap-8 md:gap-12">
          
        
          <a href="#" className="font-bold text-sm tracking-tight hover:opacity-70 transition-opacity">
            Me
          </a>

        
          <div className="hidden md:flex items-center gap-8">
         
            <a href="#highlights" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
              Highlights
            </a>
            <a href="#work" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
              Work
            </a>
            
          </div>

         <a 
            href="mailto:satyamkum2020@gmail.com" 
            className="text-sm font-bold hover:opacity-70 transition-opacity"
          >
            Get in touch
          </a>
        </nav>
      </div>

     
      <main className="pt-40 md:pt-48 pb-20 px-6 flex flex-col items-center text-center w-full max-w-5xl">
        
      
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] text-black mb-6">
          My Name is Satyam <br />
          Experienced Software <br />
          Developer
        </h1>

        
        <p className="text-lg md:text-xl text-gray-500 font-medium mb-16">
          3 years of Development. India based.
        </p>

       
        <div className="relative w-full max-w-[500px]">
          <img 
            src="/profile-removebg-preview.png" 
            alt="Satyam Srivastav" 
            className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-500"
          />
          
         
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"></div>
        </div>

      </main>
    </div>
  );
};

export default Header;