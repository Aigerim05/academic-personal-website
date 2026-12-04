import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { LanguageProvider } from "./i18n/LanguageContext";
import { Layout } from "./components/Layout";
import { AboutPage } from "./pages/AboutPage";
import { EducationPage } from "./pages/EducationPage";
import { ResearchPage } from "./pages/ResearchPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { CommunitiesPage } from "./pages/CommunitiesPage";
import { PlacesPage } from "./pages/PlacesPage";

export default function App() {
  return (
    <LanguageProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<AboutPage />} />
            <Route path="/education" element={<EducationPage />} />
            <Route path="/research" element={<ResearchPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/communities" element={<CommunitiesPage />} />
            <Route path="/places" element={<PlacesPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </HashRouter>
    </LanguageProvider>
  );
}
