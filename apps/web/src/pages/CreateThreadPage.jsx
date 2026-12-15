import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/customSupabaseClient';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';

const CreateThreadPage = () => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('General');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      toast({ variant: "destructive", title: "Error", description: "You must be logged in." });
      return;
    }
    
    setLoading(true);

    const { error } = await supabase.from('forum_threads').insert({
      title,
      category,
      content,
      author_id: user.id,
      author_name: user.user_metadata?.full_name || user.email.split('@')[0],
      author_email: user.email
    });

    setLoading(false);

    if (error) {
      toast({ variant: "destructive", title: "Failed to create thread", description: error.message });
    } else {
      toast({ title: "Success", description: "Thread created successfully!" });
      navigate('/forum');
    }
  };

  const categories = ["General", "News", "Crypto", "Banking", "Technology", "Strategy"];

  return (
    <>
      <Helmet>
        <title>New Discussion - FinTech Hub</title>
      </Helmet>
      <div className="max-w-2xl mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold text-slate-900 mb-8">Start a New Discussion</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
          <div>
            <Label>Title</Label>
            <Input 
              value={title} 
              onChange={e => setTitle(e.target.value)} 
              placeholder="What's on your mind?" 
              required 
            />
          </div>

          <div>
            <Label>Category</Label>
            <select 
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              value={category}
              onChange={e => setCategory(e.target.value)}
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <Label>Content</Label>
            <Textarea 
              value={content} 
              onChange={e => setContent(e.target.value)} 
              placeholder="Elaborate on your topic..." 
              required 
              className="min-h-[200px]"
            />
          </div>

          <div className="flex justify-end space-x-4">
             <Button type="button" variant="ghost" onClick={() => navigate('/forum')}>Cancel</Button>
             <Button type="submit" disabled={loading}>
               {loading ? "Posting..." : "Create Thread"}
             </Button>
          </div>
        </form>
      </div>
    </>
  );
};

export default CreateThreadPage;