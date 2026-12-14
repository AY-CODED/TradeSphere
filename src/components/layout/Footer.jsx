// src/components/layout/Footer.jsx
import { Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '../../assets/images/Logo.png';

const Footer = () => {
  return (
    <footer className="bg-[#f8faff] border-t border-gray-200 py-10 px-4 md:px-6 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center lg:items-start justify-between gap-8 lg:gap-10">
        
        {/* Left Section - Brand & Bio */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-xs">
          <div className="inline-flex items-center justify-center rounded-xl bg-slate-950 px-3 py-1.5 mb-3 shadow-sm ring-1 ring-violet-500/30">
            <img 
              src={Logo} 
              alt="Kuromart Logo" 
              className="h-8 w-auto object-contain" 
            />
          </div>
          <p className="text-[11px] md:text-xs text-gray-500 leading-relaxed font-medium">
            KuroMart — Thompson, Manitoba, Canada
          </p>
          <p className="mt-2 text-[11px] md:text-xs text-gray-500 leading-relaxed font-medium">
            Questions? Call or text:{' '}
            <a href="tel:+12049394323" className="font-semibold text-green-700 hover:underline">+1 (204) 939-4323</a>
          </p>
        </div>

        {/* Middle Section - Links */}
        <div className="flex flex-col items-center gap-4 w-full lg:w-auto">
          <div className="flex flex-wrap justify-center gap-x-4 md:gap-x-6 gap-y-3 text-[10px] sm:text-[11px] font-bold text-slate-700 uppercase tracking-wider">
            <Link to="/privacy" className="hover:text-emerald-600 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-emerald-600 transition-colors">Terms of Service</Link>
            <Link to="/buyer-protection" className="hover:text-emerald-600 transition-colors">Buyer Protection</Link>
            <Link to="/returns" className="hover:text-emerald-600 transition-colors">Returns</Link>
          </div>
          <div className="flex justify-center text-[10px] sm:text-[11px] font-bold text-slate-700 uppercase tracking-wider">
            <a href="mailto:support@kuromart.ca" className="hover:text-emerald-600 transition-colors">Contact Support</a>
          </div>
        </div>

        {/* Right Section - Language & Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-4 lg:gap-6 mt-2 lg:mt-0">
          <button className="flex items-center gap-1.5 px-4 py-1.5 border border-gray-300 rounded-full text-[11px] text-gray-600 hover:bg-gray-100 transition-colors bg-transparent">
            <Globe size={14} className="text-gray-500 shrink-0" />
            <span className="font-medium">English (Canada)</span>
          </button>
          <div className="text-[10px] text-gray-500 leading-tight text-center sm:text-left">
            <p>© {new Date().getFullYear()}</p>
            <p>Kuromart Inc.</p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;