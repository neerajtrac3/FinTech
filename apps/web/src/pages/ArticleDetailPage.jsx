import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, User, Eye, ArrowLeft, Share2, Facebook, Twitter, Linkedin, Edit, Trash2, Clock, FileText, Download } from 'lucide-react';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { supabase } from '@/lib/customSupabaseClient';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import SEO from '@/components/SEO';
import ArticleCard from '@/components/ArticleCard';
import CommentSection from '@/components/CommentSection';

const ArticleDetailPage = () => {
  const { slug } = useParams();
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [article, setArticle] = useState(null);
  const [relatedArticles, setRelatedArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchArticle();
  }, [slug]);

  const fetchArticle = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .eq('slug', slug)
      .single();

    if (!error && data) {
      if (!data.published && (!user || (user.id !== data.author_id && !isAdmin))) {
        setArticle(null);
      } else {
        setArticle(data);
        
        await supabase
          .from('articles')
          .update({ views: (data.views || 0) + 1 })
          .eq('id', data.id);
          
        const { data: related } = await supabase
          .from('articles')
          .select('*')
          .eq('published', true)
          .eq('category', data.category)
          .neq('id', data.id)
          .limit(3);
          
        if (related) setRelatedArticles(related);
      }
    }
    setLoading(false);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this article? This action cannot be undone.')) {
      const { error } = await supabase
        .from('articles')
        .delete()
        .eq('id', article.id);

      if (error) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: error.message,
        });
      } else {
        toast({
          title: 'Success',
          description: 'Article deleted successfully.',
        });
        navigate('/articles');
      }
    }
  };

  const handleShare = (platform) => {
    const url = window.location.href;
    const text = `Check out this article: ${article?.title}`;
    let shareUrl = '';

    switch (platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      default:
        navigator.clipboard.writeText(url);
        toast({ title: "Link Copied", description: "Article URL copied to clipboard" });
        return;
    }
    
    window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-blue-600"></div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Article not found</h2>
          <Button onClick={() => navigate('/articles')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Articles
          </Button>
        </div>
      </div>
    );
  }

  const canEdit = user && (user.id === article.author_id || isAdmin);

  return (
    <>
      <SEO 
        title={article.title}
        description={article.excerpt || article.title}
        image={article.featured_image}
        url={`/articles/${article.slug}`}
        type="article"
        publishedTime={article.created_at}
        modifiedTime={article.updated_at}
        author={article.author_name}
      />

      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <Button
              onClick={() => navigate('/articles')}
              variant="ghost"
              className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 -ml-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Articles
            </Button>

            {canEdit && (
              <div className="flex items-center gap-2">
                <Link to={`/articles/${article.slug}/edit`}>
                  <Button variant="outline" size="sm" className="border-slate-300">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                </Link>
                <Button variant="destructive" size="sm" onClick={handleDelete}>
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </Button>
              </div>
            )}
          </div>

          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {article.featured_image && (
              <div className="rounded-2xl overflow-hidden mb-10 shadow-xl border border-slate-100 relative group">
                <img
                  src={article.featured_image}
                  alt={article.title}
                  loading="lazy"
                  className="w-full h-64 md:h-[450px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
              </div>
            )}

            <div className="px-0 md:px-4">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm font-bold tracking-wide border border-blue-100 uppercase">
                  {article.category}
                </span>
                {!article.published && (
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-semibold border border-yellow-200">
                    Draft
                  </span>
                )}
              </div>

              <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-8 leading-[1.15] tracking-tight">
                {article.title}
              </h1>

              <div className="flex flex-wrap items-center justify-between gap-6 text-sm text-slate-500 mb-8 pb-8 border-b border-slate-200">
                <div className="flex flex-wrap items-center gap-6">
                   <div className="flex items-center font-medium text-slate-700">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mr-3 text-sm font-bold text-slate-600 border border-slate-200">
                        {article.author_name?.charAt(0).toUpperCase()}
                    </div>
                     <div>
                       <span className="block text-slate-900 font-bold">{article.author_name || 'Anonymous'}</span>
                       <span className="text-xs text-slate-500">Author</span>
                     </div>
                   </div>
                   
                   <div className="h-8 w-[1px] bg-slate-200 hidden sm:block"></div>

                   <div className="flex flex-col">
                     <div className="flex items-center text-slate-700 font-medium">
                       <Calendar className="w-4 h-4 mr-2 text-slate-400" />
                       {new Date(article.created_at).toLocaleDateString('en-US', {
                         year: 'numeric',
                         month: 'long',
                         day: 'numeric'
                       })}
                     </div>
                     {article.updated_at && article.updated_at !== article.created_at && (
                       <span className="text-xs text-slate-400 mt-0.5 flex items-center">
                          <Clock className="w-3 h-3 mr-1" /> Updated: {new Date(article.updated_at).toLocaleDateString()}
                       </span>
                     )}
                   </div>

                   <div className="h-8 w-[1px] bg-slate-200 hidden sm:block"></div>

                   <div className="flex items-center text-slate-600">
                     <Eye className="w-4 h-4 mr-2 text-slate-400" />
                     {article.views || 0} views
                   </div>
                </div>

                <div className="flex items-center gap-2">
                   <Button size="icon" variant="ghost" className="h-9 w-9 rounded-full hover:text-blue-400 hover:bg-blue-50" onClick={() => handleShare('twitter')}>
                     <Twitter className="w-4 h-4" />
                   </Button>
                   <Button size="icon" variant="ghost" className="h-9 w-9 rounded-full hover:text-blue-700 hover:bg-blue-50" onClick={() => handleShare('linkedin')}>
                     <Linkedin className="w-4 h-4" />
                   </Button>
                   <Button size="icon" variant="ghost" className="h-9 w-9 rounded-full hover:text-blue-600 hover:bg-blue-50" onClick={() => handleShare('facebook')}>
                     <Facebook className="w-4 h-4" />
                   </Button>
                   <Button size="icon" variant="ghost" className="h-9 w-9 rounded-full hover:text-slate-900 hover:bg-slate-100" onClick={() => handleShare('copy')}>
                     <Share2 className="w-4 h-4" />
                   </Button>
                </div>
              </div>

              {article.pdf_url && (
                <div className="mb-10 bg-slate-50 border border-slate-200 rounded-lg p-4 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-red-100 rounded-lg">
                      <FileText className="w-6 h-6 text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">Attached Document</h4>
                      <p className="text-xs text-slate-500">Download PDF associated with this article</p>
                    </div>
                  </div>
                  <a href={article.pdf_url} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="text-slate-700 border-slate-300 hover:border-slate-400">
                      <Download className="w-4 h-4 mr-2" />
                      Download PDF
                    </Button>
                  </a>
                </div>
              )}

              {/* Content - Now rendering HTML from Rich Text Editor */}
              <div className="prose prose-lg prose-slate prose-blue max-w-none mb-16 font-serif">
                 <div className="ql-editor p-0" dangerouslySetInnerHTML={{ __html: article.content }} />
              </div>
              
              <div id="comments">
                <CommentSection articleId={article.id} articleAuthorId={article.author_id} />
              </div>

              {relatedArticles.length > 0 && (
                <div className="border-t border-slate-200 pt-16 mt-16">
                   <h3 className="text-2xl font-bold text-slate-900 mb-8">Related Articles</h3>
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {relatedArticles.map((related) => (
                        <ArticleCard key={related.id} article={related} />
                      ))}
                   </div>
                </div>
              )}
            </div>
          </motion.article>
        </div>
      </div>
    </>
  );
};

export default ArticleDetailPage;