import React from 'react';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { FileText, MessageSquare, Plus } from 'lucide-react';

const UserDashboardPage = () => {
  const { user } = useAuth();

  return (
    <>
      <Helmet>
        <title>Dashboard - FinTech Hub</title>
      </Helmet>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Welcome, {user?.email}</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <MessageSquare className="w-5 h-5 mr-2 text-blue-600" />
              Community Discussions
            </h2>
            <p className="text-slate-600 mb-6">Join the conversation or start a new discussion thread.</p>
            <div className="flex space-x-3">
              <Link to="/forum">
                <Button variant="outline">Browse Forum</Button>
              </Link>
              <Link to="/forum/new">
                <Button>Start Discussion</Button>
              </Link>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
             <h2 className="text-xl font-semibold mb-4 flex items-center">
              <FileText className="w-5 h-5 mr-2 text-green-600" />
              Latest Articles
            </h2>
            <p className="text-slate-600 mb-6">Read the latest insights in FinTech.</p>
             <Link to="/articles">
                <Button variant="outline">Read Articles</Button>
              </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserDashboardPage;