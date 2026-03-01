import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ClientListPage } from './pages/ClientListPage';
import { ClientDetailPage } from './pages/ClientDetailPage';
import { ClientFormPage } from './pages/ClientFormPage';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-zinc-950">
        <Routes>
          <Route path="/" element={<ClientListPage />} />
          <Route path="/clients/new" element={<ClientFormPage />} />
          <Route path="/clients/:id" element={<ClientDetailPage />} />
          <Route path="/clients/:id/edit" element={<ClientFormPage />} />
        </Routes>
      </div>
    </Router>
  );
}
