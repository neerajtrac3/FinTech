import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Globe, Shield, Wallet, Banknote, Smartphone, PieChart, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import SEO from '@/components/SEO';
import ArticleCard from '@/components/ArticleCard';
import { supabase } from '@/lib/customSupabaseClient';

const HomePage = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [latestArticles, setLatestArticles] = React.useState([]);

  React.useEffect(() => {
    const fetchLatest = async () => {
      const { data } = await supabase
        .from('articles')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false })
        .limit(3);
      if (data) setLatestArticles(data);
    };
    fetchLatest();
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      // In a real app, send to API
      toast({
        title: "Subscribed!",
        description: "Thank you for joining our newsletter.",
      });
      setEmail('');
    }
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "FinTech Hub",
    "url": "https://fintechhub.com",
    "logo": "https://fintechhub.com/logo.png",
    "sameAs": [
      "https://www.facebook.com/fintechhub",
      "https://twitter.com/fintechhub",
      "https://www.linkedin.com/company/fintechhub"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1-555-555-5555",
      "contactType": "Customer Service"
    }
  };

  const features = [
    {
      icon: TrendingUp,
      title: 'Market Analysis',
      description: 'Real-time data and trends shaping the future of financial markets and digital assets.',
    },
    {
      icon: Globe,
      title: 'Global Payments',
      description: 'Insights into cross-border payment infrastructure and modernization of SWIFT.',
    },
    {
      icon: Shield,
      title: 'Cybersecurity',
      description: 'Bank-grade security protocols and compliance standards for modern fintech.',
    },
    {
      icon: Smartphone,
      title: 'Digital Banking',
      description: 'The evolution of neobanks and mobile-first financial experiences.',
    },
  ];

  return (
    <>
      <SEO 
        title="FinTech Hub - Modern Banking & Financial Technology Insights" 
        description="Discover the latest in fintech and banking modernization. Access curated articles, resources, and insights from industry experts on FinTech Hub."
        schema={schema}
        url="/"
      />

      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white">
          <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-50"></div>
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-slate-50 to-transparent"></div>
          
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="text-left"
              >
                <div className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm text-blue-800 mb-8">
                  <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2"></span>
                  The #1 Community for Fintech Pros
                </div>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-8 text-slate-900 tracking-tight leading-tight">
                  The Future of <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-500">
                    Money & Tech
                  </span>
                </h1>
                <p className="text-xl text-slate-600 mb-10 max-w-lg leading-relaxed">
                  Join thousands of developers, bankers, and innovators building the next generation of financial services.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/signup">
                    <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg h-auto shadow-lg shadow-blue-900/10">
                      Start Reading
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                  <Link to="/about">
                    <Button size="lg" variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-50 px-8 py-6 text-lg h-auto">
                      Our Mission
                    </Button>
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="hidden lg:grid grid-cols-2 gap-4"
              >
                <div className="space-y-4 translate-y-8">
                  <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100">
                    <Wallet className="w-10 h-10 text-orange-500 mb-4" />
                    <h3 className="font-bold text-slate-900">Digital Wallets</h3>
                    <p className="text-sm text-slate-500 mt-2">Next-gen payments infrastructure</p>
                  </div>
                  <div className="bg-blue-600 p-6 rounded-2xl shadow-xl border border-blue-500 text-white">
                    <PieChart className="w-10 h-10 text-blue-200 mb-4" />
                    <h3 className="font-bold">Analytics</h3>
                    <p className="text-sm text-blue-100 mt-2">Data-driven banking decisions</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-slate-900 p-6 rounded-2xl shadow-xl border border-slate-800 text-white">
                    <Banknote className="w-10 h-10 text-emerald-400 mb-4" />
                    <h3 className="font-bold">DeFi</h3>
                    <p className="text-sm text-slate-400 mt-2">Decentralized protocols</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-100">
                    <Smartphone className="w-10 h-10 text-blue-600 mb-4" />
                    <h3 className="font-bold text-slate-900">Mobile First</h3>
                    <p className="text-sm text-slate-500 mt-2">Seamless user experiences</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-slate-900 tracking-tight">
                Intelligence for Modern Banking
              </h2>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                Comprehensive resources to help organizations navigate the complex landscape of financial technology.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white p-8 rounded-xl border border-slate-200 hover:border-blue-300 transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50 group"
                >
                  <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                    <feature.icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-slate-900">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Latest Articles */}
        {latestArticles.length > 0 && (
          <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
             <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-12">
                   <div>
                     <h2 className="text-3xl font-bold text-slate-900 mb-2">Latest Insights</h2>
                     <p className="text-slate-600">Fresh thinking from our experts</p>
                   </div>
                   <Link to="/articles">
                      <Button variant="ghost" className="text-blue-600 hover:text-blue-700">View All <ArrowRight className="w-4 h-4 ml-2" /></Button>
                   </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {latestArticles.map((article, i) => (
                    <motion.div 
                      key={article.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <ArticleCard article={article} />
                    </motion.div>
                  ))}
                </div>
             </div>
          </section>
        )}

        {/* Newsletter Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 border-t border-slate-200">
           <div className="max-w-3xl mx-auto text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                 <Mail className="w-8 h-8 text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Subscribe to our Newsletter</h2>
              <p className="text-slate-600 mb-8">Get the latest fintech trends and banking modernization strategies delivered straight to your inbox.</p>
              
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                 <Input 
                   type="email" 
                   placeholder="Enter your email address" 
                   value={email}
                   onChange={(e) => setEmail(e.target.value)}
                   className="bg-white"
                   required
                 />
                 <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white shrink-0">
                   Subscribe
                 </Button>
              </form>
              <p className="text-xs text-slate-500 mt-4">No spam, unsubscribe at any time.</p>
           </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-slate-900 to-slate-800 p-12 rounded-3xl shadow-2xl relative overflow-hidden"
            >
              {/* Decorative circles */}
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl"></div>
              
              <div className="relative z-10">
                <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white tracking-tight">
                  Ready to Shape the Future?
                </h2>
                <p className="text-slate-300 text-lg mb-10 max-w-2xl mx-auto">
                  Join our community of forward-thinking professionals and get access to exclusive fintech insights.
                </p>
                <Link to="/signup">
                  <Button size="lg" className="bg-white text-slate-900 hover:bg-blue-50 px-10 py-6 text-lg h-auto font-bold border-0">
                    Get Started Now
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default HomePage;