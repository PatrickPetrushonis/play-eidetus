import { BrowserRouter as Router, Navigate, Routes, Route } from 'react-router-dom';

import { Layout } from './components/Layout';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <Layout pagename="Home">
            <Home />
          </Layout>
        } />

        {/* GitHub Pages also serves the home page at /index.html. */}
        <Route path="/index.html" element={<Navigate to="/" replace />} />

        {/* 404 page */}
        <Route path="*" element={
          <Layout pagename="Page Not Found">
            <NotFound />
          </Layout>
        } />
      </Routes>
    </Router>
  );
}

export default App;
