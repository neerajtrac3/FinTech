import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Wrench, Loader2, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/customSupabaseClient';
import ModernizationToolCard from '@/components/ModernizationToolCard';

const ModernizationToolsPage = () => {
  const [tools, setTools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTools();
  }, []);

  const fetchTools = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const { data, error: fetchError } = await supabase
        .from('modernization_tools')
        .select('*')
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;

      setTools(data || []);
    } catch (err) {
      console.error('Error fetching tools:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Modernization Tools - FinTech Hub</title>
        <meta name="description" content="Access downloadable templates, checklists, and frameworks to accelerate your banking modernization journey." />
      </Helmet>

      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-orange-500 rounded-2xl mb-6 shadow-lg">
              <Wrench className="w-8 h-8 text-white" />
            </div>
            
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Modernization <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-500">Tools</span>
            </h1>
            
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Downloadable templates, checklists, and frameworks designed to accelerate your banking modernization journey. 
              Each resource has been crafted by industry experts to address real-world challenges.
            </p>
          </motion.div>

          {/* Loading State */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
              <p className="text-slate-600 font-medium">Loading modernization tools...</p>
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-red-50 border border-red-200 rounded-xl p-6 flex items-start space-x-4 max-w-2xl mx-auto"
            >
              <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-red-900 font-bold mb-1">Error Loading Tools</h3>
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            </motion.div>
          )}

          {/* Tools Grid */}
          {!loading && !error && tools.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {tools.map((tool) => (
                <ModernizationToolCard key={tool.id} tool={tool} />
              ))}
            </motion.div>
          )}

          {/* Empty State */}
          {!loading && !error && tools.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Wrench className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">No Tools Available</h3>
              <p className="text-slate-600 max-w-md mx-auto">
                Check back soon! We're constantly adding new resources to help with your modernization journey.
              </p>
            </motion.div>
          )}

          {/* Info Section */}
          {!loading && !error && tools.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mt-16 bg-gradient-to-r from-blue-50 to-orange-50 rounded-2xl p-8 border border-blue-100"
            >
              <h2 className="text-2xl font-bold text-slate-900 mb-4">How to Use These Tools</h2>
              <div className="grid md:grid-cols-3 gap-6 text-sm text-slate-700">
                <div>
                  <div className="font-bold text-blue-600 mb-2">1. Download</div>
                  <p>Click the download button to access the template or checklist in your preferred format.</p>
                </div>
                <div>
                  <div className="font-bold text-purple-600 mb-2">2. Customize</div>
                  <p>Adapt the framework to your organization's specific needs and context.</p>
                </div>
                <div>
                  <div className="font-bold text-orange-600 mb-2">3. Implement</div>
                  <p>Use the tools to guide your modernization initiatives and track progress.</p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
};

export default ModernizationToolsPage;