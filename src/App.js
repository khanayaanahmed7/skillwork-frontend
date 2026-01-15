// frontend/src/App.js

import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Outlet } from 'react-router-dom';

// Layouts
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';
import OnboardingLayout from './layouts/OnboardingLayout';

// Main Pages
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ProjectDetailsPage from './pages/ProjectDetailsPage';
import PostProjectPage from './pages/PostProjectPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ExploreFreelancersPage from './pages/ExploreFreelancersPage';

// Onboarding Pages
import RoleSelectionPage from './pages/onboarding/RoleSelectionPage';
import PhotoUploadPage from './pages/onboarding/PhotoUploadPage';
import ProfileDetailsPage from './pages/onboarding/ProfileDetailsPage';
import SkillsSelectionPage from './pages/onboarding/SkillsSelectionPage';
import ExperiencePage from './pages/onboarding/ExperiencePage';
import EducationPage from './pages/onboarding/EducationPage';
import CertificationPage from './pages/onboarding/CertificationPage';

// Dashboard Pages
import DashboardHomePage from './components/dashboard/DashboardHomePage';
import MyProjectsPage from './components/dashboard/MyProjectsPage';
import ProposalsPage from './components/dashboard/ProposalsPage';
import SettingsPage from './components/dashboard/SettingsPage';
import MyProfilePage from './components/dashboard/MyProfilePage';
import MyFreelancersPage from './components/dashboard/MyFreelancersPage';

// Admin Pages
import AdminRoute from './components/AdminRoute';
import AdminDashboard from './components/admin/AdminDashboard';
import UserManagementPage from './components/admin/UserManagementPage';
import PublicProfilePage from './pages/PublicProfilePage';
import ProjectManagementPage from './components/admin/ProjectManagementPage';
import ManageBlogsPage from './components/admin/ManageBlogsPage';
import BlogPostEditor from './components/admin/BlogPostEditor';
import VerifyCertificatesPage from './components/admin/VerifyCertificatesPage';
import BlogPage from './pages/BlogPage';
import SinglePostPage from './pages/SinglePostPage';


const MainLayout = () => {
    const location = useLocation();
    const noFooterPaths = ['/login', '/signup', '/forgot-password'];
    return (
      <>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/project/:projectId" element={<ProjectDetailsPage />} />
            <Route path="/post-project" element={<ProtectedRoute><PostProjectPage /></ProtectedRoute>} />
            <Route path="/edit-project/:projectId" element={<ProtectedRoute><PostProjectPage /></ProtectedRoute>} />
            <Route path="/project/:projectId/proposals" element={<ProtectedRoute><ProposalsPage /></ProtectedRoute>} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/profile/:userId" element={<PublicProfilePage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<SinglePostPage />} />
            <Route path="/freelancers" element={<ExploreFreelancersPage />} />
          </Routes>
        </main>
        {!noFooterPaths.includes(location.pathname) && <Footer />}
      </>
    );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/welcome/*" element={<ProtectedRoute><OnboardingLayout><Outlet/></OnboardingLayout></ProtectedRoute>}>
            <Route index element={<RoleSelectionPage />} />
            <Route path="photo-upload" element={<PhotoUploadPage />} />
            <Route path="profile-details" element={<ProfileDetailsPage />} />
            <Route path="skills" element={<SkillsSelectionPage />} />
            <Route path="experience" element={<ExperiencePage />} />
            <Route path="education" element={<EducationPage />} />
            <Route path="certification" element={<CertificationPage />} />
        </Route>
        
        <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>} >
          {/* User Routes */}
          <Route index element={<DashboardHomePage />} />
          <Route path="my-projects" element={<MyProjectsPage />} />
          <Route path="proposals" element={<ProposalsPage />} />
          <Route path="my-freelancers" element={<MyFreelancersPage />} />
          <Route path="my-profile" element={<MyProfilePage />} />
          <Route path="settings" element={<SettingsPage />} />

          {/* Admin Routes */}
          <Route path="admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="admin/users" element={<AdminRoute><UserManagementPage /></AdminRoute>} />
          <Route path="admin/projects" element={<AdminRoute><ProjectManagementPage /></AdminRoute>} />
          <Route path="admin/blogs" element={<AdminRoute><ManageBlogsPage /></AdminRoute>} /> {/* Nayi Line */}
          <Route path="admin/blogs/new" element={<AdminRoute><BlogPostEditor /></AdminRoute>} /> {/* Nayi Line */}
          <Route path="admin/blogs/edit/:postId" element={<AdminRoute><BlogPostEditor /></AdminRoute>} />
          <Route path="admin/verify" element={<AdminRoute><VerifyCertificatesPage /></AdminRoute>} /> {/* Nayi Line */}
        </Route>
        
        <Route path="/*" element={<MainLayout />} />
      </Routes>
    </Router>
  );
}
export default App;