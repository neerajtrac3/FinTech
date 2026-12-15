import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Target, Users, Lightbulb, TrendingUp, Briefcase, Award, Building2, Linkedin, Twitter, UserCheck, FileText, Scale, MessagesSquare, BadgeCheck, Settings, ArrowRight, ShieldCheck } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { supabase } from '@/lib/customSupabaseClient';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { Button } from '@/components/ui/button';

const AboutPage = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [loadingTeam, setLoadingTeam] = useState(true);
  
  const [chiefEditor, setChiefEditor] = useState(null);
  const [loadingChiefEditor, setLoadingChiefEditor] = useState(true);

  const { isAdmin } = useAuth();

  useEffect(() => {
    fetchTeam();
    fetchChiefEditor();
  }, []);

  const fetchTeam = async () => {
    try {
      const { data, error } = await supabase
        .from('team_members')
        .select('*')
        .order('display_order', { ascending: true });
      
      if (!error && data) {
        setTeamMembers(data);
      }
    } catch (err) {
      console.error("Error fetching team:", err);
    } finally {
      setLoadingTeam(false);
    }
  };

  const fetchChiefEditor = async () => {
    try {
      const { data, error } = await supabase
        .from('team_members')
        .select('*')
        .eq('name', 'Neeraj Aggarwal')
        .single();
      
      if (!error && data) {
        setChiefEditor(data);
      }
    } catch (err) {
      console.error("Error fetching chief editor:", err);
    } finally {
      setLoadingChiefEditor(false);
    }
  };

  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To democratize access to fintech knowledge and empower professionals with cutting-edge insights on banking modernization.',
    },
    {
      icon: Users,
      title: 'Community Focused',
      description: 'Building a vibrant community of fintech enthusiasts, developers, and industry leaders sharing knowledge and experiences.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation First',
      description: 'Staying at the forefront of technological advancement in financial services and digital transformation.',
    },
    {
      icon: TrendingUp,
      title: 'Growth Mindset',
      description: 'Committed to continuous learning and adaptation in the rapidly evolving fintech landscape.',
    },
  ];

  const selectionSteps = [
    {
      title: "Professional Background Screening",
      description: "We rigorously verify credentials, focusing on candidates with 5+ years of tangible experience in finance, banking technology, or regulatory compliance. We look for a proven track record of industry contributions.",
      icon: UserCheck
    },
    {
      title: "Writing & Analytical Evaluation",
      description: "Applicants must submit an original analysis or article. We evaluate clarity, depth of insight, ability to simplify complex concepts, and adherence to factual accuracy standards.",
      icon: FileText
    },
    {
      title: "Editorial Judgment Assessment",
      description: "Candidates review a test submission to demonstrate their ability to critique arguments, verify data sources, and improve content quality while maintaining the author's voice.",
      icon: Scale
    },
    {
      title: "Interview & Discussion",
      description: "A comprehensive dialogue with our senior board members to assess cultural fit, passion for our mission, and understanding of the evolving fintech landscape.",
      icon: MessagesSquare
    },
    {
      title: "Final Selection & Appointment",
      description: "Successful candidates are invited to join the board, typically starting with a probationary period to ensure their editorial standards align perfectly with our platform's goals.",
      icon: BadgeCheck
    }
  ];

  return (
    <>
      <Helmet>
        <title>About Us - FinTech Hub</title>
        <meta name="description" content="Learn about FinTech Hub's mission and meet the team driving financial innovation." />
      </Helmet>

      <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-24 relative"
          >
            {isAdmin && (
               <div className="absolute top-0 right-0 hidden md:block">
                 <Link to="/admin/team">
                   <Button variant="outline" size="sm" className="gap-2 text-slate-600 hover:text-blue-600">
                     <Settings className="w-4 h-4" />
                     Manage Team
                   </Button>
                 </Link>
               </div>
            )}

            <div className="flex justify-center mb-8">
              <Logo className="w-20 h-20" iconClassName="w-12 h-12" />
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-500">FinTech Hub</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              We're dedicated to empowering financial institutions and professionals with the knowledge and tools needed for successful digital transformation.
            </p>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24 border-y border-slate-100 py-12">
            {[
              { label: 'Articles', value: '500+', icon: Briefcase },
              { label: 'Members', value: '10k+', icon: Users },
              { label: 'Awards', value: '12', icon: Award },
              { label: 'Partners', value: '50+', icon: Building2 },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <stat.icon className="w-8 h-8 text-blue-600 mx-auto mb-3 opacity-80" />
                <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
                <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Story & Vision */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-16 items-center mb-24"
          >
            <div className="prose prose-lg text-slate-600 leading-relaxed">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Story</h2>
              <p className="mb-6">
                FinTech Hub was founded with a vision to bridge the gap between traditional banking and modern financial technology. In an era where digital transformation is no longer optional but essential, we recognized the need for a centralized platform that provides comprehensive, accessible, and actionable insights.
              </p>
              <p>
                Our team comprises industry veterans, technology enthusiasts, and financial experts who share a common passion: making fintech knowledge accessible to everyone. Whether you're a seasoned banking professional or just starting your journey in financial technology, we're here to support your growth.
              </p>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 shadow-lg rotate-2">
              <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm -rotate-2">
                 <h3 className="font-bold text-xl text-slate-900 mb-4 flex items-center gap-2">
                   <Target className="w-5 h-5 text-orange-500" />
                   Strategic Vision
                 </h3>
                 <p className="text-slate-600 mb-6">
                   To be the world's leading resource for banking technology professionals, fostering a global community of innovators who are reshaping the financial landscape.
                 </p>
                 <div className="flex -space-x-3">
                   {[1,2,3,4].map(i => (
                     <div key={i} className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-xs font-bold text-slate-500">
                       <Users className="w-4 h-4" />
                     </div>
                   ))}
                   <div className="w-10 h-10 rounded-full bg-blue-50 border-2 border-white flex items-center justify-center text-xs font-bold text-blue-600">
                     +15
                   </div>
                 </div>
              </div>
            </div>
          </motion.div>

          {/* Team Section */}
          <div className="mb-24">
             <div className="flex flex-col items-center mb-12">
               <h2 className="text-3xl font-bold text-slate-900 text-center mb-4 tracking-tight">Meet The Team</h2>
               <p className="text-center text-slate-600 max-w-2xl mx-auto mb-6">The talented individuals working behind the scenes to bring you the best fintech insights.</p>
               {isAdmin && (
                 <Link to="/admin/team" className="md:hidden">
                    <Button variant="outline" size="sm" className="gap-2">
                      <Settings className="w-4 h-4" /> Manage Team
                    </Button>
                 </Link>
               )}
             </div>

            {loadingTeam ? (
              <div className="flex justify-center py-12">
                 <div className="animate-pulse flex flex-col items-center">
                    <Users className="w-12 h-12 text-slate-300 mb-4" />
                    <div className="h-4 bg-slate-200 rounded w-32"></div>
                 </div>
              </div>
            ) : teamMembers.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {teamMembers.map((member, index) => (
                  <motion.div
                    key={member.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="group bg-white rounded-xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-slate-100 relative">
                      {member.photo_url ? (
                        <img 
                          src={member.photo_url} 
                          alt={member.name} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-300">
                          <Users className="w-16 h-16" />
                        </div>
                      )}
                      
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                        <div className="flex space-x-3">
                           <Linkedin className="w-5 h-5 text-white cursor-pointer hover:text-blue-400" />
                           <Twitter className="w-5 h-5 text-white cursor-pointer hover:text-blue-400" />
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-slate-900 mb-1">{member.name}</h3>
                      <div className="inline-block px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-100 mb-3">
                         <p className="text-blue-600 text-xs font-bold uppercase tracking-wider">{member.role}</p>
                      </div>
                      {member.bio && (
                        <p className="text-slate-500 text-sm leading-relaxed line-clamp-3">
                          {member.bio}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-slate-50 rounded-xl border border-slate-100 border-dashed">
                <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500">Our team is growing! Check back soon to meet our members.</p>
              </div>
            )}
          </div>

          {/* CHIEF EDITOR HIGHLIGHT SECTION */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-24"
          >
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl shadow-xl overflow-hidden border border-slate-700">
              <div className="grid md:grid-cols-5 gap-8 items-center">
                <div className="md:col-span-2 h-full min-h-[300px] relative bg-slate-800">
                  {loadingChiefEditor ? (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <ShieldCheck className="w-16 h-16 text-slate-600 animate-pulse" />
                    </div>
                  ) : chiefEditor?.photo_url ? (
                    <img 
                      src={chiefEditor.photo_url} 
                      alt="Neeraj Aggarwal" 
                      className="absolute inset-0 w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-800">
                      <UserCheck className="w-20 h-20 text-slate-600" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-900/80 to-transparent"></div>
                </div>
                <div className="md:col-span-3 p-8 md:p-12 md:pl-0 relative z-10 text-white">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-bold tracking-wider uppercase mb-4">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Meet Our Chief Editor
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold mb-2 text-white">Neeraj Aggarwal</h2>
                  <h3 className="text-blue-300 font-medium text-lg mb-6">Senior Technical Program Manager & Global Modernization Strategist</h3>
                  
                  <p className="text-slate-300 leading-relaxed mb-8 max-w-2xl">
                    With over 23 years of experience leading complex, large-scale modernization programs at top-tier institutions like State Street, Citizens Bank, and Royal Bank of Scotland. Neeraj sets our editorial governance and drives our mission to be the industry's most trusted hub for AI-driven modernization insights.
                  </p>
                  
                  <Link to="/chief-editor">
                    <Button className="bg-blue-600 hover:bg-blue-500 text-white h-12 px-6 rounded-lg font-medium shadow-lg hover:shadow-blue-500/20 transition-all">
                      View Full Profile
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Editorial Selection Process */}
          <div className="mb-24">
            <h2 className="text-3xl font-bold text-slate-900 text-center mb-4 tracking-tight">Editorial Selection Process</h2>
            <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
              Our merit-based evaluation framework ensures that every team member brings world-class expertise to FinTech Hub.
            </p>
            <div className="max-w-4xl mx-auto">
              <div className="space-y-6">
                {selectionSteps.map((step, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex flex-col sm:flex-row gap-6 items-start bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-md transition-all duration-300"
                  >
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 shrink-0 mx-auto sm:mx-0">
                      <step.icon className="w-8 h-8 text-blue-600" />
                    </div>
                    <div className="text-center sm:text-left w-full">
                      <div className="flex items-center justify-center sm:justify-start gap-3 mb-2">
                        <span className="bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">Step {index + 1}</span>
                        <h3 className="text-lg font-bold text-slate-900">{step.title}</h3>
                      </div>
                      <p className="text-slate-600 leading-relaxed text-sm sm:text-base">{step.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="mb-24">
            <h2 className="text-3xl font-bold text-slate-900 text-center mb-16 tracking-tight">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white p-8 rounded-xl border border-slate-200 hover:border-blue-400 hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                    <value.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutPage;