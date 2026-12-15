import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { Button } from '@/components/ui/button';
import { Shield, FileText, FolderOpen, MessageSquare, PlusCircle, Users, File } from 'lucide-react';

const AdminDashboardPage = () => {
  const { isAdmin } = useAuth();

  if (!isAdmin) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="text-center">
          <Shield className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-slate-900">Access Restricted</h1>
          <p className="text-slate-600 mt-2">You do not have permission to view this page.</p>
          <Link to="/">
            <Button className="mt-4">Return Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Admin Dashboard - FinTech Hub</title>
      </Helmet>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center space-x-4 mb-8">
           <div className="p-3 bg-purple-100 rounded-lg">
             <Shield className="w-8 h-8 text-purple-600" />
           </div>
           <div>
             <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
             <p className="text-slate-600">Manage content and system resources</p>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Content Management */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-lg font-semibold mb-4 flex items-center">
              <FileText className="w-5 h-5 mr-2 text-blue-600" />
              Articles
            </h2>
            <div className="space-y-3">
              <Link to="/articles/new" className="block">
                <Button className="w-full justify-start" variant="outline">
                  <PlusCircle className="w-4 h-4 mr-2" />
                  Create New Article
                </Button>
              </Link>
              <Link to="/articles" className="block">
                 <Button className="w-full justify-start" variant="ghost">Manage Articles</Button>
              </Link>
            </div>
          </div>

           {/* Team Management */}
           <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-lg font-semibold mb-4 flex items-center">
              <Users className="w-5 h-5 mr-2 text-indigo-600" />
              Team Members
            </h2>
            <div className="space-y-3">
              <Link to="/admin/team" className="block">
                <Button className="w-full justify-start" variant="outline">
                   <PlusCircle className="w-4 h-4 mr-2" />
                   Add / Manage Team
                </Button>
              </Link>
              <p className="text-xs text-slate-500 mt-2">
                Update the "Meet the Team" section on the About page.
              </p>
            </div>
          </div>

          {/* Resources Management */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-lg font-semibold mb-4 flex items-center">
              <FolderOpen className="w-5 h-5 mr-2 text-orange-600" />
              Resources & PDFs
            </h2>
            <div className="space-y-3">
              <Link to="/resources" className="block">
                <Button className="w-full justify-start" variant="outline">
                   <PlusCircle className="w-4 h-4 mr-2" />
                   Upload New Resource
                </Button>
              </Link>
              <p className="text-xs text-slate-500 mt-2">
                Manage PDF uploads and official documents in the Resources section.
              </p>
            </div>
          </div>

          {/* Governance Documents */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-lg font-semibold mb-4 flex items-center">
              <File className="w-5 h-5 mr-2 text-teal-600" />
              Governance & Editorial Documents
            </h2>
            <div className="space-y-3">
              <Link to="/admin/documents" className="block">
                <Button className="w-full justify-start" variant="outline">
                   <PlusCircle className="w-4 h-4 mr-2" />
                   Manage Documents
                </Button>
              </Link>
              <p className="text-xs text-slate-500 mt-2">
                Upload governance policies, editorial guidelines, and official frameworks.
              </p>
            </div>
          </div>

          {/* Forum Moderation */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-lg font-semibold mb-4 flex items-center">
              <MessageSquare className="w-5 h-5 mr-2 text-green-600" />
              Community Forum
            </h2>
            <div className="space-y-3">
               <Link to="/forum" className="block">
                <Button className="w-full justify-start" variant="outline">
                   Browse All Threads
                </Button>
              </Link>
              <p className="text-xs text-slate-500 mt-2">
                 You can delete threads and replies directly from the forum pages.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboardPage;