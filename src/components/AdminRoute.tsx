import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

export default function AdminRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  console.log("=== AdminRoute Debug ===");
  console.log("Loading:", loading);
  console.log("User:", user);
  console.log("User.rol:", user?.rol);

  // ✅ Esperar a que termine de cargar
  if (loading) {
    console.log("⏳ Aún cargando...");
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Cargando...</p>
        </div>
      </div>
    );
  }

  // ✅ Si no está logueado, ir a login
  if (!user) {
    console.log("❌ No hay usuario, redirigiendo a login");
    return <Navigate to="/login" replace />;
  }

  // ✅ Verificar rol
  console.log("Rol obtenido:", user.rol);
  if (user.rol !== "admin") {
    console.error("❌ ACCESO DENEGADO - rol actual:", user.rol);
    return <Navigate to="/dashboard" replace />;
  }

  console.log("✅ Acceso concedido a admin");
  return <>{children}</>;
}