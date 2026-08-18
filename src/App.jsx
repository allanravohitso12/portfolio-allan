import { Toaster } from "@/components/ui/toaster";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClientInstance } from "@/lib/query-client";

import {
  BrowserRouter as Router,
  Route,
  Routes,
} from "react-router-dom";

import PageNotFound from "./lib/PageNotFound";
import ScrollToTop from "./components/ScrollToTop";
import Preloader from "./components/portfolio/Preloader";

import { useState } from "react";

import Home from "./pages/Home";

function App() {
  const [loading, setLoading] = useState(true);

  // Afficher le Preloader au démarrage
  if (loading) {
    return (
      <Preloader
        onComplete={() => {
          setLoading(false);
        }}
      />
    );
  }

  // Afficher le site une fois le Preloader terminé
  return (
    <QueryClientProvider client={queryClientInstance}>
      <Router>
        <ScrollToTop />

        <Routes>
          {/* Page principale */}
          <Route path="/" element={<Home />} />

          {/* Page 404 */}
          <Route path="*" element={<PageNotFound />} />
        </Routes>

        {/* Notifications */}
        <Toaster />
      </Router>
    </QueryClientProvider>
  );
}

export default App;