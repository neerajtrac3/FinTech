import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { supabase } from '@/lib/customSupabaseClient';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import FileUpload from '@/components/FileUpload';
import { Button } from '@/components/ui/button';
import { FileText, Download, Trash2, Loader2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { motion } from 'framer-motion';

const ResourcesPage = () => {
  const { isAdmin, user } = useAuth();
  const { toast } = useToast();
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const { data, error } = await supabase
        .from('documents')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setDocuments(data || []);
    } catch (error) {
      console.error('Error fetching documents:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (file) => {
    if (!file) return;
    setUploading(true);

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      // 1. Upload to Storage
      const { error: uploadError } = await supabase.storage
        .from('documents')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // 2. Insert into Database
      const { error: dbError } = await supabase.from('documents').insert({
        title: file.name,
        file_path: filePath,
        file_size: file.size,
        file_type: file.type,
        uploaded_by: user.id
      });

      if (dbError) throw dbError;

      toast({
        title: "Success",
        description: "Document uploaded successfully"
      });
      
      fetchDocuments();
    } catch (error) {
      console.error('Error uploading:', error);
      toast({
        variant: "destructive",
        title: "Upload Failed",
        description: error.message
      });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id, filePath) => {
    if (!window.confirm('Are you sure you want to delete this document?')) return;

    try {
      // 1. Delete from Storage
      const { error: storageError } = await supabase.storage
        .from('documents')
        .remove([filePath]);

      if (storageError) throw storageError;

      // 2. Delete from DB
      const { error: dbError } = await supabase
        .from('documents')
        .delete()
        .eq('id', id);

      if (dbError) throw dbError;

      toast({ title: "Document deleted" });
      setDocuments(documents.filter(doc => doc.id !== id));
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message
      });
    }
  };

  const getPublicUrl = (path) => {
    const { data } = supabase.storage.from('documents').getPublicUrl(path);
    return data.publicUrl;
  };

  return (
    <>
      <Helmet>
        <title>Resources - FinTech Hub</title>
      </Helmet>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Documents & Resources</h1>
          <p className="text-slate-600">Access official reports, whitepapers, and guidelines.</p>
        </div>

        {isAdmin && (
          <div className="mb-12 bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h2 className="text-lg font-semibold mb-4">Upload New Document</h2>
            <div className="max-w-xl">
               {uploading ? (
                 <div className="flex items-center space-x-3 text-blue-600">
                   <Loader2 className="w-5 h-5 animate-spin" />
                   <span>Uploading document...</span>
                 </div>
               ) : (
                 <FileUpload onFileSelect={handleFileUpload} />
               )}
            </div>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {documents.length === 0 ? (
               <div className="col-span-full text-center py-12 bg-slate-50 rounded-lg">
                 <p className="text-slate-500">No documents available yet.</p>
               </div>
            ) : (
              documents.map((doc, index) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  key={doc.id} 
                  className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-2 bg-red-50 rounded-lg">
                      <FileText className="w-6 h-6 text-red-600" />
                    </div>
                    {isAdmin && (
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(doc.id, doc.file_path)} className="text-slate-400 hover:text-red-600 h-8 w-8 p-0">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-1 truncate" title={doc.title}>{doc.title}</h3>
                  <p className="text-xs text-slate-500 mb-4">
                    {(doc.file_size / (1024 * 1024)).toFixed(2)} MB • {new Date(doc.created_at).toLocaleDateString()}
                  </p>
                  <div className="mt-auto pt-4 border-t border-slate-100">
                    <a href={getPublicUrl(doc.file_path)} target="_blank" rel="noopener noreferrer" className="block w-full">
                      <Button variant="outline" className="w-full">
                        <Download className="w-4 h-4 mr-2" />
                        Download PDF
                      </Button>
                    </a>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default ResourcesPage;