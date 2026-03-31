import { Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import ResultPage from './pages/ResultPage.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Universal Insurance ID (UIID)</h1>
        <p>Emergency-ready, consent-based insurance verification demo</p>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/result" element={<ResultPage />} />
        </Routes>
      </main>
    </div>
  );
}
