import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { supabase } from '@/lib/customSupabaseClient';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MessageSquare, Plus, Search, User, Trash2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { cn } from '@/lib/utils';

const ForumPage = () => {
  const [threads, setThreads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { user, isAdmin } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    fetchThreads();
  }, [searchTerm]);

  const fetchThreads = async () => {
    setLoading(true);
    let query = supabase
      .from('forum_threads')
      .select('*')
      .order('created_at', { ascending: false });

    if (searchTerm) {
      query = query.ilike('title', `%${searchTerm}%`);
    }

    const { data, error } = await query;
    if (error) {
      console.error('Error fetching threads:', error);
    } else {
      setThreads(data || []);
    }
    setLoading(false);
  };

  const handleDeleteThread = async (id, e) => {
    e.preventDefault(); // Prevent link navigation
    if (!window.confirm("Delete this thread?")) return;

    const { error } = await supabase.from('forum_threads').delete().eq('id', id);
    if (!error) {
      toast({ title: "Thread deleted" });
      setThreads(threads.filter(t => t.id !== id));
    } else {
      toast({ variant: "destructive", title: "Error", description: error.message });
    }
  };

  return (
    <>
      <Helmet>
        <title>Community Forum - FinTech Hub</title>
      </Helmet>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Community Forum</h1>
            <p className="text-slate-600">Join the discussion on the latest FinTech trends.</p>
          </div>
          {user && (
            <Link to="/forum/new">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="w-4 h-4 mr-2" />
                Start Discussion
              </Button>
            </Link>
          )}
        </div>

        {/* Search */}
        <div className="mb-8 relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
          <Input 
            placeholder="Search discussions..." 
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Thread List */}
        <div className="space-y-4">
          {loading ? (
             <p className="text-center text-slate-500 py-10">Loading discussions...</p>
          ) : threads.length === 0 ? (
             <div className="text-center py-16 bg-slate-50 rounded-xl border border-slate-200 border-dashed">
               <MessageSquare className="w-12 h-12 text-slate-300 mx-auto mb-3" />
               <h3 className="text-lg font-medium text-slate-900">No discussions yet</h3>
               <p className="text-slate-500 mb-4">Be the first to start a conversation!</p>
               {user && (
                 <Link to="/forum/new">
                   <Button variant="outline">Create Thread</Button>
                 </Link>
               )}
             </div>
          ) : (
            threads.map((thread) => (
              <Link key={thread.id} to={`/forum/${thread.id}`} className="block group">
                <div className="bg-white p-6 rounded-lg border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="px-2 py-0.5 rounded-full bg-slate-100 text-xs font-medium text-slate-600 uppercase tracking-wide">
                          {thread.category}
                        </span>
                        <span className="text-xs text-slate-400">•</span>
                        <span className="text-xs text-slate-500">{new Date(thread.created_at).toLocaleDateString()}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-slate-900 group-hover:text-blue-600 transition-colors mb-2">
                        {thread.title}
                      </h3>
                      <div className="flex items-center text-sm text-slate-500 space-x-4">
                        <div className="flex items-center">
                          <User className="w-4 h-4 mr-1.5 opacity-70" />
                          {thread.author_name}
                        </div>
                        {/* Add reply count query if needed, keeping simple for now */}
                      </div>
                    </div>
                    
                    {(isAdmin || (user && user.id === thread.author_id)) && (
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-slate-400 hover:text-red-600 hover:bg-red-50 -mt-2 -mr-2"
                        onClick={(e) => handleDeleteThread(thread.id, e)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default ForumPage;