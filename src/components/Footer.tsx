import React from 'react';

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-sm text-white/40">
          © {new Date().getFullYear()} Logic Loop. All rights reserved.
        </div>
        
        <div className="flex items-center space-x-8">
          <a href="#" className="text-sm text-white/40 hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="text-sm text-white/40 hover:text-white transition-colors">Terms of Service</a>
        </div>


      </div>
    </footer>
  );
};

export default Footer;
