import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/customSupabaseClient';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { MessageSquare, User, ArrowLeft, Trash2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const ForumThreadPage = () => {
  const { id } = useParams();
  const [thread, setThread] = useState(null);
  const [replies, setReplies] = useState([]);
  const [newReply, setNewReply] = useState('');
  const [loading, setLoading] = useState(true);
  const { user, isAdmin } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    fetchThreadData();
  }, [id]);

  const fetchThreadData = async () => {
    // Fetch Thread
    const { data: threadData, error: threadError } = await supabase
      .from('forum_threads')
      .select('*')
      .eq('id', id)
      .single();

    if (threadError) {
      console.error(threadError);
      navigate('/forum');
      return;
    }
    setThread(threadData);

    // Fetch Replies
    const { data: replyData } = await supabase
      .from('forum_replies')
      .select('*')
      .eq('thread_id', id)
      .order('created_at', { ascending: true });

    setReplies(replyData || []);
    setLoading(false);
  };

  const handleReply = async (e) => {
    e.preventDefault();
    if (!user) return toast({ title: "Please login to reply" });
    if (!newReply.trim()) return;

    const { error } = await supabase.from('forum_replies').insert({
      thread_id: id,
      content: newReply,
      author_id: user.id,
      author_name: user.user_metadata?.full_name || user.email.split('@')[0]
    });

    if (!error) {
      setNewReply('');
      fetchThreadData(); // Refresh to see new reply
      toast({ title: "Reply posted" });
    } else {
      toast({ variant: "destructive", title: "Error", description: error.message });
    }
  };

  const handleDeleteReply = async (replyId) => {
    if (!window.confirm("Delete this reply?")) return;
    const { error } = await supabase.from('forum_replies').delete().eq('id', replyId);
    if (!error) {
       setReplies(replies.filter(r => r.id !== replyId));
    }
  };

  if (loading) return <div className="p-12 text-center">Loading...</div>;
  if (!thread) return null;

  return (
    <>
      <Helmet>
        <title>{thread.title} - FinTech Hub</title>
      </Helmet>
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <Button variant="ghost" onClick={() => navigate('/forum')} className="mb-6 pl-0 hover:bg-transparent hover:text-blue-600">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Discussions
        </Button>

        {/* Thread Header */}
        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm mb-8">
          <div className="flex items-center space-x-2 mb-4">
             <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold uppercase">
                {thread.category}
             </span>
             <span className="text-slate-400 text-xs">•</span>
             <span className="text-slate-500 text-xs">{new Date(thread.created_at).toLocaleDateString()}</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-6">{thread.title}</h1>
          <div className="prose max-w-none text-slate-700 mb-8 whitespace-pre-wrap">
            {thread.content}
          </div>
          <div className="flex items-center pt-6 border-t border-slate-100">
            <div className="flex items-center text-sm font-medium text-slate-900">
               <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center mr-3">
                 <User className="w-4 h-4 text-slate-500" />
               </div>
               {thread.author_name}
            </div>
          </div>
        </div>

        {/* Replies Section */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-slate-900 flex items-center">
            <MessageSquare className="w-5 h-5 mr-2" />
            {replies.length} Replies
          </h3>

          {replies.map((reply) => (
            <div key={reply.id} className="bg-slate-50 p-6 rounded-lg border border-slate-200">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center text-sm font-semibold text-slate-900">
                   <span className="text-blue-600">{reply.author_name}</span>
                   <span className="mx-2 text-slate-300">•</span>
                   <span className="text-slate-400 font-normal">{new Date(reply.created_at).toLocaleDateString()}</span>
                </div>
                {isAdmin && (
                  <Button variant="ghost" size="sm" onClick={() => handleDeleteReply(reply.id)} className="h-6 w-6 p-0 text-slate-400 hover:text-red-600">
                    <Trash2 className="w-3 h-3" />
                  </Button>
                )}
              </div>
              <div className="text-slate-700 whitespace-pre-wrap">{reply.content}</div>
            </div>
          ))}

          {/* Reply Form */}
          {user ? (
            <form onSubmit={handleReply} className="mt-8">
              <Textarea
                placeholder="Write your reply..."
                value={newReply}
                onChange={e => setNewReply(e.target.value)}
                className="mb-4 min-h-[120px]"
              />
              <Button type="submit">Post Reply</Button>
            </form>
          ) : (
             <div className="bg-blue-50 p-6 rounded-lg text-center mt-8">
               <p className="text-blue-800 mb-3">Log in to join the conversation</p>
               <Button onClick={() => navigate('/login')} variant="outline" className="border-blue-200 text-blue-700 hover:bg-blue-100">
                 Login to Reply
               </Button>
             </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ForumThreadPage;