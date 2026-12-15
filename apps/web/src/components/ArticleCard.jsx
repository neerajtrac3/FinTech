import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, Eye, ArrowUpRight, Zap, Smartphone, Cpu, Lightbulb, FileText, Landmark } from 'lucide-react';
import { motion } from 'framer-motion';

const getCategoryIcon = (category) => {
  switch (category) {
    case 'Fintech Modernization': return Zap;
    case 'Banking Modernization': return Landmark;
    case 'Technology': return Cpu;
    case 'Innovation': return Lightbulb;
    default: return FileText;
  }
};

const ArticleCard = ({ article }) => {
  const CategoryIcon = getCategoryIcon(article.category);

  return (
    <Link to={`/articles/${article.slug}`}>
      <motion.div
        whileHover={{ y: -5 }}
        className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl hover:shadow-blue-900/5 hover:border-blue-200 transition-all duration-300 h-full flex flex-col group relative"
      >
        <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <ArrowUpRight className="w-4 h-4 text-blue-600" />
        </div>

        {article.featured_image ? (
          <div className="overflow-hidden h-48 relative">
            <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/5 transition-colors duration-300 z-10" />
            <img
              src={article.featured_image}
              alt={article.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        ) : (
          <div className="h-48 bg-slate-50 flex items-center justify-center border-b border-slate-100">
            <CategoryIcon className="w-12 h-12 text-slate-300" />
          </div>
        )}

        <div className="p-6 flex-1 flex flex-col">
          <div className="mb-4">
            <span className="inline-flex items-center px-3 py-1 bg-slate-50 text-slate-700 rounded-full text-xs font-semibold uppercase tracking-wide border border-slate-200 group-hover:border-blue-200 group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors">
              <CategoryIcon className="w-3.5 h-3.5 mr-1.5" />
              {article.category}
            </span>
          </div>
          
          <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
            {article.title}
          </h3>
          
          {article.excerpt && (
            <p className="text-slate-600 text-sm mb-6 line-clamp-3 flex-1 leading-relaxed">
              {article.excerpt}
            </p>
          )}
          
          <div className="flex items-center gap-4 text-xs text-slate-500 mt-auto pt-4 border-t border-slate-100">
            <div className="flex items-center">
              <User className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
              <span className="font-medium">{article.author_name || 'Anonymous'}</span>
            </div>
            <div className="flex items-center ml-auto">
              <Calendar className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
              {new Date(article.created_at).toLocaleDateString()}
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default ArticleCard;