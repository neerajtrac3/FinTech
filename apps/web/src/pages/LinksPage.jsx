import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Plus, ExternalLink, Trash2, BookOpen, Wrench, FileCode, Newspaper, Link as LinkIcon, Download } from 'lucide-react';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { supabase } from '@/lib/customSupabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/components/ui/use-toast';

const getCategoryIcon = (category) => {
  switch (category) {
    case 'Resources': return BookOpen;
    case 'Tools': return Wrench;
    case 'Documentation': return FileCode;
    case 'News': return Newspaper;
    default: return LinkIcon;
  }
};

const LinksPage = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    url: '',
    description: '',
    category: 'Resources',
  });

  const categories = ['Resources', 'Tools', 'Documentation', 'News', 'Other'];

  useEffect(() => {
    fetchLinks();
  }, []);

  const fetchLinks = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('links')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setLinks(data);
    }
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'You must be logged in to add links',
      });
      return;
    }

    const { error } = await supabase.from('links').insert([
      {
        ...formData,
        created_by: user.id,
      },
    ]);

    if (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error.message,
      });
    } else {
      toast({
        title: 'Success',
        description: 'Link added successfully!',
      });
      setFormData({ title: '', url: '', description: '', category: 'Resources' });
      setIsOpen(false);
      fetchLinks();
    }
  };

  const handleDelete = async (id) => {
    const { error } = await supabase.from('links').delete().eq('id', id);

    if (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error.message,
      });
    } else {
      toast({
        title: 'Success',
        description: 'Link deleted successfully!',
      });
      fetchLinks();
    }
  };

  const groupedLinks = categories.reduce((acc, category) => {
    acc[category] = links.filter((link) => link.category === category);
    return acc;
  }, {});

  return (
    <>
      <Helmet>
        <title>Important Links - FinTech Hub</title>
        <meta name="description" content="Access curated resources, tools, and documentation for fintech and banking modernization." />
      </Helmet>

      <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 border-b border-slate-200 pb-8">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 mb-2 tracking-tight flex items-center gap-3">
                <LinkIcon className="w-8 h-8 text-blue-600" />
                Resource Directory
              </h1>
              <p className="text-slate-600 text-lg">Curated tools and documentation for professionals</p>
            </div>
            {user && (
              <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogTrigger asChild>
                  <Button className="mt-4 md:mt-0 bg-blue-600 hover:bg-blue-700 text-white shadow-sm">
                    <Plus className="w-5 h-5 mr-2" />
                    Add Resource
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-white border-slate-200">
                  <DialogHeader>
                    <DialogTitle className="text-slate-900">Add New Link</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="title" className="text-slate-700">Title</Label>
                      <Input
                        id="title"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        required
                        className="mt-2 bg-white border-slate-300 text-slate-900"
                      />
                    </div>
                    <div>
                      <Label htmlFor="url" className="text-slate-700">URL</Label>
                      <Input
                        id="url"
                        type="url"
                        value={formData.url}
                        onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                        required
                        className="mt-2 bg-white border-slate-300 text-slate-900"
                      />
                    </div>
                    <div>
                      <Label htmlFor="category" className="text-slate-700">Category</Label>
                      <select
                        id="category"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="mt-2 w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-slate-900"
                      >
                        {categories.map((cat) => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="description" className="text-slate-700">Description</Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className="mt-2 bg-white border-slate-300 text-slate-900"
                        rows={3}
                      />
                    </div>
                    <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      Add Link
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            )}
          </div>

          {loading ? (
            <div className="text-center py-24">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-blue-600"></div>
            </div>
          ) : (
            <div className="space-y-12">
              {categories.map((category) => {
                const categoryLinks = groupedLinks[category];
                if (!categoryLinks || categoryLinks.length === 0) return null;
                const CategoryIcon = getCategoryIcon(category);

                return (
                  <motion.div
                    key={category}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                        <CategoryIcon className="w-5 h-5 text-blue-600" />
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900">{category}</h2>
                      <span className="ml-2 text-sm text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">{categoryLinks.length}</span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {categoryLinks.map((link) => (
                        <div
                          key={link.id}
                          className="bg-white p-6 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 group flex flex-col h-full"
                        >
                          <div className="flex justify-between items-start mb-3">
                            <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                              {link.title}
                            </h3>
                            {user && user.id === link.created_by && (
                              <button
                                onClick={() => handleDelete(link.id)}
                                className="text-slate-300 hover:text-red-500 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                          
                          {link.description && (
                            <p className="text-slate-600 text-sm mb-6 leading-relaxed line-clamp-2">
                              {link.description}
                            </p>
                          )}
                          
                          <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
                            <span className="text-xs text-slate-400 font-mono">
                              {new URL(link.url).hostname}
                            </span>
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-semibold group/link"
                            >
                              Open
                              <ExternalLink className="w-3.5 h-3.5 ml-1.5 group-hover/link:translate-x-0.5 transition-transform" />
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default LinksPage;