import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PlatformProvider } from './context/PlatformContext';
import { HomePage } from './pages/HomePage';
import { ModePage } from './pages/ModePage';

export default function App() {
  return (
    <ErrorBoundary>
      <PlatformProvider>
        <BrowserRouter>
          <Routes>
            {/* Main landing page · Profile overview (no navigation category) */}
            <Route path="/" element={<HomePage />} />

            {/* Clean redirects from legacy URLs */}
            <Route path="/profile" element={<Navigate to="/" replace />} />
            <Route path="/engineering" element={<Navigate to="/technology" replace />} />
            <Route path="/projects" element={<Navigate to="/technology" replace />} />
            <Route path="/projects-tech" element={<Navigate to="/technology" replace />} />
            <Route path="/professional" element={<Navigate to="/technology" replace />} />
            <Route path="/academic" element={<Navigate to="/technology" replace />} />
            <Route path="/photography" element={<Navigate to="/visuals" replace />} />
            <Route path="/photography-videography" element={<Navigate to="/visuals" replace />} />
            <Route path="/videography" element={<Navigate to="/visuals" replace />} />
            <Route path="/interests" element={<Navigate to="/beyond" replace />} />
            <Route path="/hobbies" element={<Navigate to="/beyond" replace />} />
            <Route path="/connect" element={<Navigate to="/" replace />} />
            <Route path="/social" element={<Navigate to="/" replace />} />
            <Route path="/personal" element={<Navigate to="/visuals" replace />} />
            <Route path="/admin" element={<Navigate to="/" replace />} />
            <Route path="/maps" element={<Navigate to="/" replace />} />

            {/* 3 Primary Navigation Pillars: /technology, /visuals, /beyond */}
            <Route path="/:slug" element={<ModePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </PlatformProvider>
    </ErrorBoundary>
  );
}
