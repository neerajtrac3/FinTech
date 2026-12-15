import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { ArrowLeft, Calendar, MessageSquare, UserCog, Play, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { runAllAprilMigrations, getAprilMigrationSummary } from '@/utils/aprilDatesMigration';

export default function AprilMigrationPage() {
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState(null);
  const [progress, setProgress] = useState(0);

  const handleRunMigration = async () => {
    setIsRunning(true);
    setProgress(0);
    setResults(null);

    try {
      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 300);

      const migrationResults = await runAllAprilMigrations();
      
      clearInterval(progressInterval);
      setProgress(100);
      
      const summary = getAprilMigrationSummary(migrationResults);
      setResults(summary);
    } catch (error) {
      console.error('Migration failed:', error);
      setResults({
        success: false,
        message: `Migration failed: ${error.message}`,
        error: error.message
      });
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Helmet>
        <title>April Dates Migration - Admin Tools</title>
        <meta name="description" content="Update article and forum thread dates to April 2026, and manage author roles" />
      </Helmet>

      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <Link to="/admin-dashboard" className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Admin Dashboard
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">April Dates Migration</h1>
          <p className="text-gray-600">Update article dates, forum thread dates, and author roles for April 2026</p>
        </div>

        {/* Migration Tasks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Calendar className="w-8 h-8 text-blue-600" />
              </div>
              <CardTitle className="text-lg mt-2">Article Dates</CardTitle>
              <CardDescription>Update 4 banking articles to April 2026</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Digital Transformation → Apr 5</li>
                <li>• Legacy Systems → Apr 10</li>
                <li>• Curriculum Innovation → Apr 15</li>
                <li>• Cloud-Native → Apr 20</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <MessageSquare className="w-8 h-8 text-green-600" />
              </div>
              <CardTitle className="text-lg mt-2">Forum Threads</CardTitle>
              <CardDescription>Update 6 forum threads to April 2026</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Best practices → Apr 3</li>
                <li>• Challenges → Apr 8</li>
                <li>• AI role → Apr 12</li>
                <li>• Security → Apr 17</li>
                <li>• Customer experience → Apr 22</li>
                <li>• Compliance → Apr 25</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <UserCog className="w-8 h-8 text-purple-600" />
              </div>
              <CardTitle className="text-lg mt-2">Author Roles</CardTitle>
              <CardDescription>Set Neeraj Aggarwal's roles by date</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• February 2026 → Editor</li>
                <li>• May 2026+ → Chief Editor</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Run Migration Button */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Execute Migration</CardTitle>
            <CardDescription>
              This will update all article dates, forum thread dates, and author roles according to the specifications above.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!results && (
              <Button
                onClick={handleRunMigration}
                disabled={isRunning}
                size="lg"
                className="w-full"
              >
                <Play className="w-5 h-5 mr-2" />
                {isRunning ? 'Running Migration...' : 'Run Migration'}
              </Button>
            )}

            {isRunning && (
              <div className="mt-4">
                <Progress value={progress} className="h-2" />
                <p className="text-sm text-gray-600 mt-2 text-center">
                  Processing... {progress}%
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Results */}
        {results && (
          <Card className={results.success ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}>
            <CardHeader>
              <div className="flex items-center gap-3">
                {results.success ? (
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                ) : (
                  <XCircle className="w-8 h-8 text-red-600" />
                )}
                <div>
                  <CardTitle className={results.success ? 'text-green-900' : 'text-red-900'}>
                    {results.success ? 'Migration Completed Successfully' : 'Migration Failed'}
                  </CardTitle>
                  <CardDescription className={results.success ? 'text-green-700' : 'text-red-700'}>
                    {results.message}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {results.summary && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Articles Summary */}
                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-blue-600" />
                      Articles Updated
                    </h3>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Total Updated:</span>
                        <span className="font-medium text-gray-900">{results.summary.totalArticlesUpdated}</span>
                      </div>
                      {results.articles && results.articles.details.length > 0 && (
                        <div className="mt-3 space-y-1">
                          {results.articles.details.map((detail, index) => (
                            <div key={index} className="text-xs text-gray-600 flex items-start gap-2">
                              {detail.status === 'updated' ? (
                                <CheckCircle2 className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                              ) : detail.status === 'error' ? (
                                <XCircle className="w-3 h-3 text-red-600 mt-0.5 flex-shrink-0" />
                              ) : (
                                <AlertCircle className="w-3 h-3 text-yellow-600 mt-0.5 flex-shrink-0" />
                              )}
                              <span className="flex-1">{detail.title}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Threads Summary */}
                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <MessageSquare className="w-5 h-5 text-green-600" />
                      Forum Threads Updated
                    </h3>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Total Updated:</span>
                        <span className="font-medium text-gray-900">{results.summary.totalThreadsUpdated}</span>
                      </div>
                      {results.threads && results.threads.details.length > 0 && (
                        <div className="mt-3 space-y-1">
                          {results.threads.details.map((detail, index) => (
                            <div key={index} className="text-xs text-gray-600 flex items-start gap-2">
                              {detail.status === 'updated' ? (
                                <CheckCircle2 className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                              ) : detail.status === 'error' ? (
                                <XCircle className="w-3 h-3 text-red-600 mt-0.5 flex-shrink-0" />
                              ) : (
                                <AlertCircle className="w-3 h-3 text-yellow-600 mt-0.5 flex-shrink-0" />
                              )}
                              <span className="flex-1 truncate">{detail.title}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Roles Summary */}
                  <div className="bg-white rounded-lg p-4 border border-gray-200 md:col-span-2">
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <UserCog className="w-5 h-5 text-purple-600" />
                      Author Roles Updated
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Editor Role (Feb 2026):</span>
                          <span className="font-medium text-gray-900">{results.summary.totalEditorRoles}</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Chief Editor Role (May+ 2026):</span>
                          <span className="font-medium text-gray-900">{results.summary.totalChiefEditorRoles}</span>
                        </div>
                      </div>
                    </div>
                    {results.roles && (
                      <div className="mt-3 grid grid-cols-2 gap-4">
                        {results.roles.editorUpdates.details.length > 0 && (
                          <div>
                            <p className="text-xs font-medium text-gray-700 mb-1">Editor Articles:</p>
                            <div className="space-y-1">
                              {results.roles.editorUpdates.details.map((detail, index) => (
                                <div key={index} className="text-xs text-gray-600 flex items-start gap-2">
                                  <CheckCircle2 className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                                  <span className="flex-1">{detail.title}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                        {results.roles.chiefEditorUpdates.details.length > 0 && (
                          <div>
                            <p className="text-xs font-medium text-gray-700 mb-1">Chief Editor Articles:</p>
                            <div className="space-y-1">
                              {results.roles.chiefEditorUpdates.details.map((detail, index) => (
                                <div key={index} className="text-xs text-gray-600 flex items-start gap-2">
                                  <CheckCircle2 className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                                  <span className="flex-1">{detail.title}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-6 flex gap-3">
                <Button
                  onClick={() => {
                    setResults(null);
                    setProgress(0);
                  }}
                  variant="outline"
                  className="flex-1"
                >
                  Reset
                </Button>
                <Link to="/admin-dashboard" className="flex-1">
                  <Button className="w-full">
                    Return to Dashboard
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Warning Notice */}
        {!results && (
          <Card className="border-yellow-200 bg-yellow-50">
            <CardContent className="pt-6">
              <div className="flex gap-3">
                <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-yellow-900 mb-1">Important Notes</h3>
                  <ul className="text-sm text-yellow-800 space-y-1">
                    <li>• This migration will update created_at and updated_at timestamps</li>
                    <li>• Author role changes will affect February and May 2026 articles by Neeraj Aggarwal</li>
                    <li>• Make sure to backup your data before running migrations</li>
                    <li>• Migration can be run multiple times safely (idempotent operations)</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}