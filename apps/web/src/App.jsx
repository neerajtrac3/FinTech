import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { SupabaseAuthProvider } from '@/contexts/SupabaseAuthContext';
import { Toaster } from '@/components/ui/toaster';
import Layout from '@/components/Layout';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import ArticlesPage from '@/pages/ArticlesPage';
import ArticleDetailPage from '@/pages/ArticleDetailPage';
import CreateArticlePage from '@/pages/CreateArticlePage';
import EditArticlePage from '@/pages/EditArticlePage';
import ResourcesPage from '@/pages/ResourcesPage';
import DocumentsPage from '@/pages/DocumentsPage';
import ForumPage from '@/pages/ForumPage';
import ForumThreadPage from '@/pages/ForumThreadPage';
import CreateThreadPage from '@/pages/CreateThreadPage';
import LinksPage from '@/pages/LinksPage';
import AchievementsPage from '@/pages/AchievementsPage';
import ModernizationToolsPage from '@/pages/ModernizationToolsPage';
import LoginPage from '@/pages/LoginPage';
import SignupPage from '@/pages/SignupPage';
import UserDashboardPage from '@/pages/UserDashboardPage';
import AdminDashboardPage from '@/pages/AdminDashboardPage';
import ManageTeamPage from '@/pages/ManageTeamPage';
import NeerajAggarwalProfilePage from '@/pages/NeerajAggarwalProfilePage';
import SubmissionGuidelinesPage from '@/pages/SubmissionGuidelinesPage';
import DataMigrationPage from '@/pages/DataMigrationPage';
import AprilMigrationPage from '@/pages/AprilMigrationPage';

function App() {
  return (
    <SupabaseAuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/articles" element={<ArticlesPage />} />
            <Route path="/articles/:slug" element={<ArticleDetailPage />} />
            <Route path="/articles/create" element={<CreateArticlePage />} />
            <Route path="/articles/:slug/edit" element={<EditArticlePage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/documents" element={<DocumentsPage />} />
            <Route path="/forum" element={<ForumPage />} />
            <Route path="/forum/:id" element={<ForumThreadPage />} />
            <Route path="/forum/create" element={<CreateThreadPage />} />
            <Route path="/forum/new" element={<Navigate to="/forum/create" replace />} />
            <Route path="/links" element={<LinksPage />} />
            <Route path="/achievements" element={<AchievementsPage />} />
            <Route path="/modernization-tools" element={<ModernizationToolsPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/dashboard" element={<UserDashboardPage />} />
            <Route path="/admin-dashboard" element={<AdminDashboardPage />} />
            <Route path="/admin/manage-team" element={<ManageTeamPage />} />
            <Route path="/neeraj-aggarwal" element={<NeerajAggarwalProfilePage />} />
            <Route path="/submission-guidelines" element={<SubmissionGuidelinesPage />} />
            <Route path="/admin/data-migration" element={<DataMigrationPage />} />
            <Route path="/admin/april-migration" element={<AprilMigrationPage />} />
          </Routes>
        </Layout>
      </Router>
      <Toaster />
    </SupabaseAuthProvider>
  );
}

export default App;