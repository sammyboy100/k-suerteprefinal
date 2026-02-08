import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import AdminRoute from "@/components/AdminRoute";

import Index from "./pages/Index";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import QuienesSomos from "./pages/QuienesSomos";
import Tienda from "./pages/Tienda";
import Eventos from "./pages/Eventos";
import Noticias from "./pages/Noticias";
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";

// Legal pages
import Terminos from "./pages/legal/Terminos";
import Privacidad from "./pages/legal/Privacidad";
import Cookies from "./pages/legal/Cookies";
import Reglamento from "./pages/legal/Reglamento";
import LibroReclamaciones from "./pages/legal/LibroReclamaciones";

import { SupabaseStatus } from "./components/SupabaseStatus";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        {/* ✅ Sonner global */}
        <Sonner richColors position="top-right" />

        <BrowserRouter>
          <Routes>
            <Route path="/status" element={<SupabaseStatus />} />
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />
            <Route path="/quienes-somos" element={<QuienesSomos />} />
            <Route path="/tienda" element={<Tienda />} />
            <Route path="/eventos" element={<Eventos />} />
            <Route path="/noticias" element={<Noticias />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/admin" element={<AdminRoute><Admin /></AdminRoute>} />
            {/* Legal routes */}
            <Route path="/terminos" element={<Terminos />} />
            <Route path="/privacidad" element={<Privacidad />} />
            <Route path="/cookies" element={<Cookies />} />
            <Route path="/reglamento" element={<Reglamento />} />
            <Route path="/libro-reclamaciones" element={<LibroReclamaciones />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
