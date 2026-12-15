import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Mail, ChevronRight } from 'lucide-react';
import Logo from '@/components/Logo';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 border-t border-slate-200 mt-auto" role="contentinfo" itemScope itemType="http://schema.org/WPFooter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2.5 mb-6">
              <Logo className="w-8 h-8" />
              <span className="text-xl font-bold text-slate-900 tracking-tight">FinTech Hub</span>
            </div>
            <p className="text-slate-600 mb-8 max-w-sm leading-relaxed text-sm">
              Your trusted source for fintech and banking modernization insights. Empowering financial professionals globally with data-driven intelligence and community resources.
            </p>
            <div className="flex space-x-5">
              <a href="#" aria-label="Twitter" className="text-slate-400 hover:text-blue-600 transition-colors transform hover:scale-110 duration-200">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" aria-label="LinkedIn" className="text-slate-400 hover:text-blue-700 transition-colors transform hover:scale-110 duration-200">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" aria-label="GitHub" className="text-slate-400 hover:text-slate-900 transition-colors transform hover:scale-110 duration-200">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" aria-label="Email Us" className="text-slate-400 hover:text-orange-500 transition-colors transform hover:scale-110 duration-200">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-slate-900 font-bold mb-6 text-sm uppercase tracking-wider">Quick Links</h3>
            <nav>
              <ul className="space-y-3">
                {[
                  { name: 'Home', path: '/' },
                  { name: 'Articles', path: '/articles' },
                  { name: 'About Us', path: '/about' },
                  { name: 'Achievements', path: '/achievements' }
                ].map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="group flex items-center text-slate-600 hover:text-blue-600 transition-colors text-sm">
                      <ChevronRight className="w-3 h-3 mr-2 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h3 className="text-slate-900 font-bold mb-6 text-sm uppercase tracking-wider">Resources</h3>
            <nav>
              <ul className="space-y-3">
                {[
                  { name: 'Important Links', path: '/links' },
                  { name: 'Contact Support', path: '#' },
                  { name: 'Privacy Policy', path: '#' },
                  { name: 'Terms of Service', path: '#' }
                ].map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="group flex items-center text-slate-600 hover:text-blue-600 transition-colors text-sm">
                      <ChevronRight className="w-3 h-3 mr-2 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="border-t border-slate-200 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
          <p>© {year} FinTech Hub. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              System Operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;