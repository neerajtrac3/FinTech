import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { migrateArticles, getMigrationSummary } from '@/utils/articleMigration';
import { 
  Database, 
  Upload, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  ArrowLeft,
  Loader2
} from 'lucide-react';
import { useAuth } from '@/contexts/SupabaseAuthContext';

export default function DataMigrationPage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isAdmin } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [migrationResults, setMigrationResults] = useState(null);

  const handleMigration = async () => {
    setIsLoading(true);
    setMigrationResults(null);

    try {
      const results = await migrateArticles();
      const summary = getMigrationSummary(results);
      
      setMigrationResults(summary);

      if (summary.success) {
        toast({
          title: "Migration Successful",
          description: summary.message,
          variant: "default"
        });
      } else {
        toast({
          title: "Migration Completed with Errors",
          description: summary.message,
          variant: "destructive"
        });
      }
    } catch (error) {
      toast({
        title: "Migration Failed",
        description: error.message || "An error occurred during migration",
        variant: "destructive"
      });
      console.error('Migration error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12">
        <Helmet>
          <title>Data Migration - Access Denied</title>
          <meta name="description" content="Admin access required for data migration operations" />
        </Helmet>
        
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
            <p className="text-gray-600 mb-6">
              You must be an administrator to access the data migration page.
            </p>
            <Button onClick={() => navigate('/')} variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Return to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-12">
      <Helmet>
        <title>Data Migration - Article Database</title>
        <meta name="description" content="Migrate new articles to the database while avoiding duplicates" />
      </Helmet>

      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Button 
            onClick={() => navigate('/admin')} 
            variant="ghost" 
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Admin Dashboard
          </Button>
          
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-blue-600 p-3 rounded-lg">
              <Database className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900">Data Migration</h1>
          </div>
          <p className="text-gray-600 text-lg">
            Add new articles to the database while automatically avoiding duplicates
          </p>
        </div>

        {/* Migration Control Panel */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Article Migration
          </h2>
          <p className="text-gray-600 mb-6">
            This migration will add 10 new technology articles to the database. 
            The system will automatically check for duplicate slugs and skip any articles that already exist.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-blue-900 mb-2">Articles to be migrated:</h3>
            <ul className="space-y-1 text-sm text-blue-800">
              <li>• Government Digital Services Modernization (Feb 2026)</li>
              <li>• Enterprise Cloud Infrastructure Strategy (Feb 2026)</li>
              <li>• Banking Changes - Curriculum Innovation in Tech (Mar 2026)</li>
              <li>• Legacy System Modernization Roadmap (Mar 2026)</li>
              <li>• Machine Learning Applications in Enterprise (Mar 2026)</li>
              <li>• Advanced Cybersecurity Defense Mechanisms (Mar 2026)</li>
              <li>• Distributed Systems Architecture Design (Apr 2026)</li>
              <li>• Infrastructure Automation and Orchestration (Apr 2026)</li>
              <li>• Regulatory Compliance in Data Management (Apr 2026)</li>
              <li>• Remote Work Technology Evolution (May 2026)</li>
            </ul>
          </div>

          <Button 
            onClick={handleMigration}
            disabled={isLoading}
            size="lg"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                Running Migration...
              </>
            ) : (
              <>
                <Upload className="h-5 w-5 mr-2" />
                Start Migration
              </>
            )}
          </Button>
        </div>

        {/* Migration Results */}
        {migrationResults && (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Migration Results
            </h2>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-gray-600 mb-1">Total Articles</div>
                <div className="text-2xl font-bold text-gray-900">
                  {migrationResults.total}
                </div>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <div className="text-sm text-green-700 mb-1">Inserted</div>
                <div className="text-2xl font-bold text-green-700">
                  {migrationResults.inserted}
                </div>
              </div>
              <div className="bg-yellow-50 rounded-lg p-4">
                <div className="text-sm text-yellow-700 mb-1">Skipped</div>
                <div className="text-2xl font-bold text-yellow-700">
                  {migrationResults.skipped}
                </div>
              </div>
              <div className="bg-red-50 rounded-lg p-4">
                <div className="text-sm text-red-700 mb-1">Errors</div>
                <div className="text-2xl font-bold text-red-700">
                  {migrationResults.errors}
                </div>
              </div>
            </div>

            {/* Detailed Results */}
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-900 mb-3">Detailed Log:</h3>
              {migrationResults.details.map((detail, index) => (
                <div 
                  key={index}
                  className={`flex items-start gap-3 p-4 rounded-lg border ${
                    detail.status === 'inserted' 
                      ? 'bg-green-50 border-green-200' 
                      : detail.status === 'skipped'
                      ? 'bg-yellow-50 border-yellow-200'
                      : 'bg-red-50 border-red-200'
                  }`}
                >
                  {detail.status === 'inserted' && (
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  )}
                  {detail.status === 'skipped' && (
                    <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  )}
                  {detail.status === 'error' && (
                    <XCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900 mb-1">
                      {detail.title}
                    </div>
                    <div className="text-sm text-gray-600">
                      Slug: <code className="bg-white px-2 py-1 rounded">{detail.slug}</code>
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      {detail.reason}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Success Message */}
            {migrationResults.success && (
              <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-2 text-green-800">
                  <CheckCircle className="h-5 w-5" />
                  <span className="font-semibold">
                    Migration completed successfully!
                  </span>
                </div>
                <p className="text-sm text-green-700 mt-2">
                  All articles have been processed. You can now view the new articles on the Articles page.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}