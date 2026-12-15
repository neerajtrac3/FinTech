import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, Calendar, Image as ImageIcon, Loader2 } from 'lucide-react';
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

const EditArticlePage = () => {
  const { slug } = useParams();
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    author_name: '', // Added author_name field
    excerpt: '',
    content: '',
    category: 'Fintech Modernization',
    featured_image: '',
    published: true,
    created_at: '',
    pdf_url: '',
  });

  const categories = [
    'Fintech Modernization',
    'Banking Modernization',
    'Technology',
    'Innovation',
  ];

  useEffect(() => {
    fetchArticle();
  }, [slug]);

  const fetchArticle = async () => {
    try {
      const { data, error } = await supabase
        .from('articles')
        .select('*')
        .eq('slug', slug)
        .single();

      if (error) throw error;

      if (data.author_id !== user?.id && !isAdmin) {
        toast({
          variant: 'destructive',
          title: 'Unauthorized',
          description: 'You can only edit your own articles.',
        });
        navigate('/articles');
        return;
      }

      const formattedDate = new Date(data.created_at).toISOString().slice(0, 16);

      setFormData({
        ...data,
        created_at: formattedDate
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to fetch article details.',
      });
      navigate('/articles');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value,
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
    if (!user) return;
    setSaving(true);

    try {
      const updates = {
        title: formData.title,
        author_name: formData.author_name, // Include author_name in updates
        excerpt: formData.excerpt,
        content: formData.content,
        category: formData.category,
        featured_image: formData.featured_image,
        published: formData.published,
        pdf_url: formData.pdf_url,
        created_at: new Date(formData.created_at).toISOString(),
        updated_at: new Date().toISOString(),
      };

      const { error } = await supabase
        .from('articles')
        .update(updates)
        .eq('id', formData.id);

      if (error) throw error;

      toast({
        title: 'Success',
        description: 'Article updated successfully!',
      });
      navigate(`/articles/${formData.slug}`);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error.message,
      });
    } finally {
      setSaving(false);
    }
  };

  const quillModules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      ['link', 'blockquote'],
      ['clean']
    ],
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-blue-600"></div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Edit Article - FinTech Hub</title>
      </Helmet>

      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <Button
            onClick={() => navigate(`/articles/${slug}`)}
            variant="ghost"
            className="mb-6 text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Cancel Editing
          </Button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm"
          >
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-3xl font-bold text-slate-900">Edit Article</h1>
              <span className="text-sm text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                ID: {formData.id?.slice(0, 8)}...
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-2">
                  <Label htmlFor="title" className="text-slate-700">Title</Label>
                  <Input
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    className="mt-2 text-lg font-medium"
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
                    className="mt-2 w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="created_at" className="text-slate-700 flex items-center gap-2">
                    <Calendar className="w-4 h-4" /> Publish Date (Timestamp)
                  </Label>
                  <Input
                    id="created_at"
                    name="created_at"
                    type="datetime-local"
                    value={formData.created_at}
                    onChange={handleChange}
                    className="mt-2"
                  />
                </div>

                <div className="col-span-2">
                  <Label htmlFor="featured_image" className="text-slate-700 flex items-center gap-2">
                    <ImageIcon className="w-4 h-4" /> Featured Image URL
                  </Label>
                  <Input
                    id="featured_image"
                    name="featured_image"
                    type="url"
                    value={formData.featured_image}
                    onChange={handleChange}
                    className="mt-2"
                    placeholder="https://example.com/image.jpg"
                  />
                  {formData.featured_image && (
                    <div className="mt-4 rounded-lg overflow-hidden border border-slate-200 h-40 w-full relative bg-slate-50">
                      <img 
                        src={formData.featured_image} 
                        alt="Preview" 
                        className="w-full h-full object-cover opacity-80"
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/800x400?text=Invalid+Image+URL'; }} 
                      />
                    </div>
                  )}
                </div>

                <div className="col-span-2">
                  <Label className="text-slate-700 mb-2 block">Attached PDF</Label>
                  {formData.pdf_url ? (
                    <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                      <span className="text-sm text-green-700 truncate max-w-[80%]">
                        {formData.pdf_url.split('/').pop()}
                      </span>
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

                <div className="col-span-2">
                  <Label htmlFor="excerpt" className="text-slate-700">Excerpt</Label>
                  <Textarea
                    id="excerpt"
                    name="excerpt"
                    value={formData.excerpt}
                    onChange={handleChange}
                    className="mt-2"
                    rows={3}
                  />
                </div>

                <div className="col-span-2">
                  <Label htmlFor="content" className="text-slate-700 mb-2 block">Content (Rich Text)</Label>
                   <ReactQuill 
                      theme="snow"
                      value={formData.content}
                      onChange={handleEditorChange}
                      modules={quillModules}
                      className="bg-white"
                      placeholder="Write your article content here..."
                    />
                </div>
              </div>

              <div className="flex items-center space-x-2 bg-slate-50 p-4 rounded-lg border border-slate-200">
                <input
                  type="checkbox"
                  id="published"
                  name="published"
                  checked={formData.published}
                  onChange={handleChange}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-600 h-4 w-4"
                />
                <Label htmlFor="published" className="font-medium cursor-pointer">
                  Publish Article
                </Label>
              </div>

              <div className="flex gap-4 pt-4 border-t border-slate-100 sticky bottom-0 bg-white pb-4 z-10">
                <Button
                  type="submit"
                  disabled={saving || uploadingPdf}
                  className="bg-blue-600 hover:bg-blue-700 text-white min-w-[150px]"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {saving ? 'Saving...' : 'Save Changes'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate(`/articles/${slug}`)}
                  className="border-slate-300"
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

export default EditArticlePage;