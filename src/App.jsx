import { Route, Routes } from 'react-router-dom'
import RootLayout from '@/layouts/root-layout'
import AboutPage from '@/pages/about'
import CareersPage from '@/pages/careers'
import ContactPage from '@/pages/contact'
import HomePage from '@/pages/home'
import InsightsPage from '@/pages/insights'
import NotFoundPage from '@/pages/not-found'
import PrivacyPage from '@/pages/privacy'
import ProjectsPage from '@/pages/projects'
import ServicePage from '@/pages/service-detail'
import ServicesPage from '@/pages/services'
import TechnologyPage from '@/pages/technology'
import TermsPage from '@/pages/terms'

export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="careers" element={<CareersPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="insights" element={<InsightsPage />} />
        <Route path="privacy" element={<PrivacyPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="services/:slug" element={<ServicePage />} />
        <Route path="technology" element={<TechnologyPage />} />
        <Route path="terms" element={<TermsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
