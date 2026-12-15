import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { supabase } from '@/lib/customSupabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import FileUpload from '@/components/FileUpload';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const CreateArticlePage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    author_name: user?.user_metadata?.full_name || '', // Prefill with user's registered name
    excerpt: '',
    content: '',
    category: 'Fintech Modernization',
    featured_image: '',
    pdf_url: '',
  });

  const categories = [
    'Fintech Modernization',
    'Banking Modernization',
    'Technology',
    'Innovation',
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleEditorChange = (content) => {
    setFormData(prev => ({ ...prev, content }));
  };

  const handlePdfUpload = async (file) => {
    if (!file) return;
    setUploadingPdf(true);

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `article-pdfs/${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('documents')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('documents')
        .getPublicUrl(fileName);

      setFormData(prev => ({ ...prev, pdf_url: data.publicUrl }));
      
      toast({
        title: "Success",
        description: "PDF attached successfully"
      });
    } catch (error) {
      console.error('Error uploading PDF:', error);
      toast({
        variant: "destructive",
        title: "Upload Failed",
        description: error.message
      });
    } finally {
      setUploadingPdf(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'You must be logged in to create articles',
      });
      navigate('/login');
      return;
    }

    setLoading(true);

    // Create a URL-friendly slug from the title
    const baseSlug = formData.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
      
    // Generate a unique suffix using timestamp and random string to prevent collisions
    // Example: my-title-lq5a8z2b-3k9z
    const timestamp = Date.now().toString(36);
    const randomStr = Math.random().toString(36).substring(2, 6);
    const slug = `${baseSlug}-${timestamp}-${randomStr}`;

    const { error } = await supabase.from('articles').insert([
      {
        ...formData,
        slug,
        author_id: user.id,
        // author_name is now explicitly from form data, but fallback to user_metadata/email if somehow missing
        author_name: formData.author_name || user.user_metadata?.full_name || user.email, 
        author_email: user.email,
        published: true,
      },
    ]);

    setLoading(false);

    if (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error.message,
      });
    } else {
      toast({
        title: 'Success',
        description: 'Article created successfully!',
      });
      navigate('/articles');
    }
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  const quillModules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      ['link', 'blockquote'],
      ['clean']
    ],
  };

  return (
    <>
      <Helmet>
        <title>Create Article - FinTech Hub</title>
        <meta name="description" content="Create a new article on FinTech Hub" />
      </Helmet>

      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <Button
            onClick={() => navigate('/articles')}
            variant="ghost"
            className="mb-6 text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Articles
          </Button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm"
          >
            <h1 className="text-3xl font-bold text-slate-900 mb-8">Create New Article</h1>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="title" className="text-slate-700">Title</Label>
                <Input
                  id="title"
                  name="title"
                  type="text"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="mt-2 bg-white border-slate-300 text-slate-900 focus:ring-blue-600 focus:border-blue-600"
                  placeholder="Enter article title"
                />
              </div>

              <div>
                <Label htmlFor="author_name" className="text-slate-700">Author Name</Label>
                <Input
                  id="author_name"
                  name="author_name"
                  type="text"
                  value={formData.author_name}
                  onChange={handleChange}
                  required
                  className="mt-2 bg-white border-slate-300 text-slate-900 focus:ring-blue-600 focus:border-blue-600"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <Label htmlFor="category" className="text-slate-700">Category</Label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="mt-2 w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="excerpt" className="text-slate-700">Excerpt</Label>
                <Textarea
                  id="excerpt"
                  name="excerpt"
                  value={formData.excerpt}
                  onChange={handleChange}
                  className="mt-2 bg-white border-slate-300 text-slate-900 focus:ring-blue-600 focus:border-blue-600"
                  placeholder="Brief description of the article"
                  rows={3}
                />
              </div>

              <div>
                <Label htmlFor="featured_image" className="text-slate-700">Featured Image URL (optional)</Label>
                <Input
                  id="featured_image"
                  name="featured_image"
                  type="url"
                  value={formData.featured_image}
                  onChange={handleChange}
                  className="mt-2 bg-white border-slate-300 text-slate-900 focus:ring-blue-600 focus:border-blue-600"
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div>
                <Label className="text-slate-700 mb-2 block">Attach PDF (Optional)</Label>
                {formData.pdf_url ? (
                  <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                    <span className="text-sm text-green-700 truncate max-w-[80%]">{formData.pdf_url.split('/').pop()}</span>
                    <Button 
                      type="button" 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => setFormData({...formData, pdf_url: ''})}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      Remove
                    </Button>
                  </div>
                ) : (
                  <div>
                    {uploadingPdf ? (
                      <div className="flex items-center space-x-2 text-sm text-blue-600">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Uploading PDF...</span>
                      </div>
                    ) : (
                      <FileUpload onFileSelect={handlePdfUpload} className="w-full" />
                    )}
                  </div>
                )}
              </div>

              <div>
                <Label htmlFor="content" className="text-slate-700 mb-2 block">Content</Label>
                <ReactQuill 
                  theme="snow"
                  value={formData.content}
                  onChange={handleEditorChange}
                  modules={quillModules}
                  className="bg-white"
                  placeholder="Write your article content here..."
                />
              </div>

              <div className="flex gap-4 pt-4 border-t border-slate-100">
                <Button
                  type="submit"
                  disabled={loading || uploadingPdf}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {loading ? 'Publishing...' : 'Publish Article'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate('/articles')}
                  className="border-slate-300 text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default CreateArticlePage;