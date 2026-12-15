import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, Layers, Zap, Landmark, Cpu, Lightbulb } from 'lucide-react';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { supabase } from '@/lib/customSupabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import ArticleCard from '@/components/ArticleCard';
import SEO from '@/components/SEO';

const ArticlesPage = () => {
  const { user } = useAuth();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Posts', icon: Layers },
    { id: 'Fintech Modernization', name: 'Fintech', icon: Zap },
    { id: 'Banking Modernization', name: 'Banking', icon: Landmark },
    { id: 'Technology', name: 'Tech', icon: Cpu },
    { id: 'Innovation', name: 'Innovation', icon: Lightbulb },
  ];

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false });

    if (!error && data) {
      setArticles(data);
    }
    setLoading(false);
  };

  const filteredArticles = articles.filter((article) => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": filteredArticles.map((article, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "url": `https://fintechhub.com/articles/${article.slug}`,
      "name": article.title
    }))
  };

  return (
    <>
      <SEO 
        title="FinTech Insights & Articles" 
        description="Browse our extensive collection of articles on Fintech Modernization, Banking Technology, and Innovation."
        schema={itemListSchema}
        url="/articles"
      />

      <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 border-b border-slate-200 pb-8">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 mb-2 tracking-tight flex items-center gap-3">
                <Layers className="w-8 h-8 text-blue-600" />
                Knowledge Base
              </h1>
              <p className="text-slate-600 text-lg">Explore expert insights on fintech and banking modernization</p>
            </div>
            {user && (
              <Link to="/articles/new">
                <Button className="mt-4 md:mt-0 bg-blue-600 hover:bg-blue-700 text-white shadow-sm">
                  <Plus className="w-5 h-5 mr-2" />
                  Create Article
                </Button>
              </Link>
            )}
          </div>

          {/* Search and Filter */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm mb-10 sticky top-20 z-10 backdrop-blur-md bg-white/90">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="relative md:col-span-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search insights..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-slate-50 border-slate-200 text-slate-900 focus:bg-white focus:border-blue-500 w-full"
                />
              </div>
              <div className="md:col-span-2 flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
                <Filter className="text-slate-400 w-5 h-5 flex-shrink-0 mr-2" />
                {categories.map((cat) => (
                  <Button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    variant={selectedCategory === cat.id ? 'default' : 'outline'}
                    size="sm"
                    className={`whitespace-nowrap transition-all duration-200 ${
                      selectedCategory === cat.id 
                      ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm border-blue-600' 
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-blue-600 hover:border-blue-200'
                    }`}
                  >
                    <cat.icon className="w-3.5 h-3.5 mr-2" />
                    {cat.name}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Articles Grid */}
          {loading ? (
            <div className="text-center py-24">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-blue-600"></div>
              <p className="text-slate-500 mt-4 font-medium">Loading articles...</p>
            </div>
          ) : filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article, index) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <ArticleCard article={article} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-white rounded-xl border border-slate-200 border-dashed">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-slate-400" />
              </div>
              <p className="text-slate-900 font-medium text-lg mb-2">No articles found</p>
              <p className="text-slate-500 text-sm">Try adjusting your search terms or changing category filters</p>
              {user && (
                <Link to="/articles/new">
                  <Button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="w-5 h-5 mr-2" />
                    Create First Article
                  </Button>
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ArticlesPage;