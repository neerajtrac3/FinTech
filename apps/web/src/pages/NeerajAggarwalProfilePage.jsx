import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Building2, 
  Award, 
  BookOpen, 
  FileText, 
  Globe, 
  CheckCircle2, 
  Target, 
  Users, 
  ArrowLeft,
  Mail,
  Zap,
  Shield,
  Briefcase
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const NeerajAggarwalProfilePage = () => {
  const expertise = [
    "Tier-0 payment systems",
    "Core banking modernization",
    "Cloud migration",
    "High-volume transaction platforms",
    "AI-enabled operating models"
  ];

  const frameworks = [
    {
      title: "UICS",
      name: "Ultra Intelligent Cloud Strategy",
      description: "A comprehensive approach to cloud adoption leveraging AI for optimization and dynamic scaling.",
      icon: Zap
    },
    {
      title: "ERMI",
      name: "Enterprise Resilience Maturity Index",
      description: "A scoring model to evaluate and enhance the operational resilience of modern financial institutions.",
      icon: Shield
    },
    {
      title: "UAMMF",
      name: "Unified AI-Mainframe Modernization Framework",
      description: "Strategies for bridging legacy mainframe systems with modern AI capabilities securely.",
      icon: Building2
    },
    {
      title: "AI-Ready Payments Architecture",
      name: "Next-Gen Payments",
      description: "Blueprint for designing payment systems capable of integrating predictive AI models.",
      icon: Target
    },
    {
      title: "Zero-Trust Banking Model",
      name: "Modern Financial Systems",
      description: "Security-first architecture pattern tailored for the complexities of digital banking.",
      icon: CheckCircle2
    }
  ];

  const venues = [
    "Finextra",
    "Medium",
    "ResearchGate",
    "The Hacker Quarterly (2600.com)",
    "Outlook India"
  ];

  const contributions = [
    "Reviewed 60+ research papers for IEEE-affiliated and Springer conferences",
    "Technical Chair & Judge for SkillsUSA Rhode Island",
    "Contributor to academic modernization initiatives at CCRI, Bryant University, Rhode Island College"
  ];

  const responsibilities = [
    "Editorial governance and content quality standards",
    "Review and evaluation of external submissions",
    "Curation of modernization frameworks, case studies, and technical insights",
    "Industry-aligned publication strategy for AI, payments, and modernization topics",
    "Contributor mentorship and knowledge-sharing initiatives"
  ];

  return (
    <>
      <Helmet>
        <title>Neeraj Aggarwal - Chief Editor | FinTech Hub</title>
        <meta name="description" content="Profile of Neeraj Aggarwal, Senior Technical Program Manager, Global Modernization Strategist, and Chief Editor of FintechModernization.com" />
      </Helmet>

      <main className="min-h-screen bg-slate-50 pb-20">
        {/* HERO SECTION */}
        <section className="relative pt-32 pb-48 px-4 sm:px-6 lg:px-8">
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
            style={{ 
              backgroundImage: "url('https://images.unsplash.com/photo-1678995635432-d9e89c7a8fc5?auto=format&fit=crop&q=80')",
            }}
          >
            <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm mix-blend-multiply" />
          </div>
          
          <div className="relative z-10 max-w-5xl mx-auto mt-12 text-center flex flex-col items-center">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative w-48 h-48 rounded-full border-4 border-white/20 shadow-2xl overflow-hidden mb-8"
            >
              <img 
                src="https://images.unsplash.com/photo-1575383596664-30f4489f9786?auto=format&fit=crop&q=80&w=400&h=400" 
                alt="Neeraj Aggarwal - Chief Editor" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-sm font-semibold tracking-wide uppercase mb-6 backdrop-blur-md">
                23+ Years of Leadership Experience
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-4 tracking-tight">
                Neeraj Aggarwal
              </h1>
              <h2 className="text-xl md:text-2xl text-slate-300 font-medium mb-2 max-w-3xl mx-auto leading-relaxed">
                Senior Technical Program Manager & Global Modernization Strategist
              </h2>
              <p className="text-lg text-blue-400 font-semibold">
                Chief Editor of Fintech Hub (FintechModernization.com)
              </p>
            </motion.div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-20 space-y-12">
          
          {/* PROFESSIONAL BACKGROUND SECTION */}
          <motion.section 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 md:p-12"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                <Briefcase className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900">Professional Background</h2>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  As a distinguished leader in financial technology, Neeraj has architected and delivered 
                  <strong className="text-slate-900 font-semibold"> large-scale modernization programs at State Street, Citizens Bank, and Royal Bank of Scotland</strong>.
                </p>
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 border-l-4 border-l-blue-600">
                  <h3 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                    <Award className="w-5 h-5 text-blue-600" />
                    Key Achievement
                  </h3>
                  <p className="text-base">
                    Directed modernization portfolios with 50+ applications and executed complex regulatory separation programs affecting 300+ branches seamlessly.
                  </p>
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Areas of Expertise</h3>
                <div className="flex flex-wrap gap-3">
                  {expertise.map((skill, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-white border border-slate-200 shadow-sm text-slate-700 font-medium rounded-lg text-sm hover:border-blue-400 hover:text-blue-700 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.section>

          {/* MODERNIZATION FRAMEWORKS SECTION */}
          <motion.section 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Proprietary Modernization Frameworks</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Methodologies and architectures designed to accelerate digital transformation in complex financial environments.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {frameworks.map((framework, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl border border-slate-200 p-6 transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className="w-12 h-12 bg-slate-50 text-slate-700 rounded-lg flex items-center justify-center mb-5 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <framework.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{framework.title}</h3>
                  <h4 className="text-sm font-semibold text-blue-600 mb-3">{framework.name}</h4>
                  <p className="text-slate-600 text-sm mb-4 leading-relaxed line-clamp-3">
                    {framework.description}
                  </p>
                  <p className="text-xs text-slate-400 border-t border-slate-100 pt-4 mt-auto">
                    (Published on Zenodo, SSRN, ResearchGate, Google Scholar)
                  </p>
                </div>
              ))}
            </div>
          </motion.section>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* PUBLICATIONS & THOUGHT LEADERSHIP SECTION */}
            <motion.section 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 h-full"
            >
              <div className="flex items-center gap-3 mb-6">
                <BookOpen className="w-6 h-6 text-orange-500" />
                <h2 className="text-2xl font-bold text-slate-900">Thought Leadership</h2>
              </div>
              <p className="text-lg text-slate-700 font-medium mb-6">
                Authored <span className="text-orange-600 font-bold">30+ technical papers</span> and thought-leadership articles focusing on enterprise architecture, AI integration, and systemic resilience.
              </p>
              
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Published Across</h3>
              <div className="flex flex-wrap gap-2">
                {venues.map((venue, index) => (
                  <span 
                    key={index}
                    className="inline-flex items-center px-3 py-1.5 rounded bg-slate-100 text-slate-700 text-sm font-medium border border-slate-200 hover:bg-slate-200 transition-colors cursor-default"
                  >
                    <Globe className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
                    {venue}
                  </span>
                ))}
              </div>
            </motion.section>

            {/* COMMUNITY CONTRIBUTIONS SECTION */}
            <motion.section 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 h-full"
            >
              <div className="flex items-center gap-3 mb-6">
                <Users className="w-6 h-6 text-green-500" />
                <h2 className="text-2xl font-bold text-slate-900">Community Contributions</h2>
              </div>
              <ul className="space-y-4">
                {contributions.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-slate-600">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.section>
          </div>

          {/* CHIEF EDITOR RESPONSIBILITIES SECTION */}
          <motion.section 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-slate-900 to-blue-950 rounded-3xl shadow-xl p-8 md:p-12 text-white relative overflow-hidden"
          >
            {/* Decorative BG element */}
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm">
                  <FileText className="w-6 h-6 text-blue-300" />
                </div>
                <h2 className="text-3xl font-bold">Chief Editor Responsibilities</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
                {responsibilities.map((resp, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0 border border-blue-400/30">
                      <span className="text-sm font-bold text-blue-200">{index + 1}</span>
                    </div>
                    <p className="text-blue-50 font-medium leading-relaxed mt-1">{resp}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* MISSION STATEMENT SECTION */}
          <motion.section 
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="py-12"
          >
            <div className="max-w-4xl mx-auto text-center relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-6 text-8xl text-slate-200 opacity-50 font-serif">"</div>
              <blockquote className="text-2xl md:text-3xl font-medium text-slate-800 leading-relaxed relative z-10 px-8">
                Make FintechModernization.com the industry's most trusted hub for AI-driven modernization insights, bridging the gap between legacy financial systems and the future of intelligent, resilient, cloud-native banking.
              </blockquote>
              <div className="mt-8 flex items-center justify-center gap-3">
                <div className="h-px w-12 bg-blue-600"></div>
                <span className="text-slate-500 font-semibold tracking-widest uppercase text-sm">Vision & Mission</span>
                <div className="h-px w-12 bg-blue-600"></div>
              </div>
            </div>
          </motion.section>

          {/* FOOTER CTA */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row justify-center gap-4 pt-8 border-t border-slate-200"
          >
            <Link to="/about">
              <Button variant="outline" size="lg" className="w-full sm:w-auto h-12 px-8 text-base border-slate-300 text-slate-700 hover:bg-slate-50">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to About Us
              </Button>
            </Link>
            <Button size="lg" className="w-full sm:w-auto h-12 px-8 text-base bg-blue-600 hover:bg-blue-700 text-white shadow-md">
              <Mail className="w-4 h-4 mr-2" />
              Contact Chief Editor
            </Button>
          </motion.div>

        </div>
      </main>
    </>
  );
};

export default NeerajAggarwalProfilePage;