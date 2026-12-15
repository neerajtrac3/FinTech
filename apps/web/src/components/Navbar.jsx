import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, Home, FileText, Link as LinkIcon, Info, Award, MessageSquare, FolderOpen, LayoutDashboard, Shield, ChevronDown, BookOpen, Wrench, Users } from 'lucide-react';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '@/components/Logo';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, signOut, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const navLinks = [
    { 
      name: 'Articles', 
      path: '/articles', 
      icon: FileText,
      dropdown: [
        { name: 'Browse Articles', path: '/articles', icon: FileText },
        { name: 'Submission Guidelines', path: '/articles/guidelines', icon: BookOpen }
      ]
    },
    { name: 'Forum', path: '/forum', icon: MessageSquare },
    { name: 'Resources', path: '/resources', icon: FolderOpen },
    { name: 'Modernization Tools', path: '/modernization-tools', icon: Wrench },
    { name: 'Links', path: '/links', icon: LinkIcon },
    { name: 'About', path: '/about', icon: Info },
  ];

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2.5 group">
            <Logo className="w-9 h-9 transition-transform group-hover:scale-105" />
            <div className="flex flex-col">
              <span className="text-xl font-bold text-slate-900 tracking-tight leading-none">FinTech Hub</span>
              <span className="text-[10px] text-slate-500 font-medium tracking-wider uppercase leading-none mt-0.5">Modern Banking</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <div key={link.name} className="relative flex items-center">
                {link.dropdown ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger className="flex items-center space-x-1.5 text-slate-600 hover:text-blue-600 font-medium transition-colors duration-200 text-sm outline-none">
                      <link.icon className="w-4 h-4 opacity-70" />
                      <span>{link.name}</span>
                      <ChevronDown className="w-3 h-3 ml-0.5 opacity-50" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-56">
                      {link.dropdown.map((item) => (
                        <DropdownMenuItem key={item.path} asChild>
                          <Link to={item.path} className="cursor-pointer w-full flex items-center">
                            {item.icon && <item.icon className="w-4 h-4 mr-2 opacity-70" />}
                            {item.name}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Link
                    to={link.path}
                    className="flex items-center space-x-1.5 text-slate-600 hover:text-blue-600 font-medium transition-colors duration-200 text-sm"
                  >
                    <link.icon className="w-4 h-4 opacity-70" />
                    <span>{link.name}</span>
                  </Link>
                )}
              </div>
            ))}
            
            {user ? (
              <div className="flex items-center space-x-3 ml-2 pl-4 border-l border-slate-200">
                {isAdmin && (
                  <Link to="/admin/team" title="Manage Team">
                    <Button variant="ghost" size="icon" className="text-slate-600 hover:text-blue-600 hover:bg-slate-50">
                       <Users className="w-4 h-4" />
                    </Button>
                  </Link>
                )}
                <Link to={isAdmin ? "/admin-dashboard" : "/dashboard"}>
                  <Button variant="ghost" size="sm" className={isAdmin ? "text-purple-600 hover:bg-purple-50" : "text-slate-700 hover:bg-slate-50"}>
                    {isAdmin ? <Shield className="w-4 h-4 mr-2" /> : <LayoutDashboard className="w-4 h-4 mr-2" />}
                    {isAdmin ? "Admin" : "Dashboard"}
                  </Button>
                </Link>
                <Button
                  onClick={handleSignOut}
                  variant="outline"
                  size="sm"
                  className="border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-orange-600"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-3 ml-2">
                <Link to="/login">
                  <Button variant="ghost" size="sm" className="text-slate-600 hover:text-blue-600">
                    Login
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-slate-600 hover:text-slate-900"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-200"
          >
            <div className="px-4 pt-2 pb-4 space-y-1">
              {navLinks.map((link) => (
                <div key={link.name}>
                  {link.dropdown ? (
                    <>
                      <div className="flex items-center space-x-3 px-3 py-2 text-slate-900 font-semibold bg-slate-50/50 rounded-md">
                        <link.icon className="w-5 h-5 opacity-70" />
                        <span>{link.name}</span>
                      </div>
                      <div className="pl-4 space-y-1 border-l-2 border-slate-100 ml-5 my-1">
                         {link.dropdown.map(item => (
                           <Link
                             key={item.path}
                             to={item.path}
                             onClick={() => setIsOpen(false)}
                             className="flex items-center space-x-3 px-3 py-2 text-slate-600 hover:text-blue-600 rounded-md transition-colors duration-200 text-sm font-medium"
                           >
                              {item.icon && <item.icon className="w-4 h-4 opacity-70" />}
                              <span>{item.name}</span>
                           </Link>
                         ))}
                      </div>
                    </>
                  ) : (
                    <Link
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center space-x-3 px-3 py-3 text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-md transition-colors duration-200 font-medium"
                    >
                      <link.icon className="w-5 h-5 opacity-70" />
                      <span>{link.name}</span>
                    </Link>
                  )}
                </div>
              ))}
              
              {user ? (
                <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                   {isAdmin && (
                    <Link to="/admin/team" onClick={() => setIsOpen(false)}>
                       <Button variant="ghost" className="w-full justify-start text-slate-600">
                          <Users className="w-4 h-4 mr-2" />
                          Manage Team
                       </Button>
                    </Link>
                   )}
                  <Link to={isAdmin ? "/admin-dashboard" : "/dashboard"} onClick={() => setIsOpen(false)}>
                     <Button variant="secondary" className="w-full justify-start">
                        {isAdmin ? <Shield className="w-4 h-4 mr-2" /> : <LayoutDashboard className="w-4 h-4 mr-2" />}
                        {isAdmin ? "Admin Dashboard" : "My Dashboard"}
                     </Button>
                  </Link>
                  <Button
                    onClick={() => { handleSignOut(); setIsOpen(false); }}
                    variant="outline"
                    className="w-full border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-orange-600 justify-start"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                </div>
              ) : (
                <div className="space-y-3 pt-4 border-t border-slate-100 mt-2">
                  <Link to="/login" onClick={() => setIsOpen(false)} className="block">
                    <Button variant="ghost" size="sm" className="w-full text-slate-600 hover:text-blue-600 justify-start">
                      Login
                    </Button>
                  </Link>
                  <Link to="/signup" onClick={() => setIsOpen(false)} className="block">
                    <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      Sign Up
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;