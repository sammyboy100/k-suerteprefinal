import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export interface UserProfile {
  id: string;
  email: string;
  nombres?: string;
  apellidos?: string;
  departamento?: string;
  ciudad?: string;
  avatar_url?: string;
  rol?: "admin" | "user";
}

type SignUpResult =
  | { needsEmailConfirmation: true; userId: string; email: string }
  | { needsEmailConfirmation: false; userId: string; email: string };

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  signUp: (email: string, password: string, userData: any) => Promise<SignUpResult>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

async function fetchProfile(userId: string): Promise<UserProfile | null> {
  const { data, error } = await supabase
    .from("usuarios")
    .select("*")
    .eq("id", userId)
    .maybeSingle();

  if (error) {
    console.error("fetchProfile error:", error);
    return null;
  }
  
  console.log("✅ Perfil obtenido desde DB:", data);
  
  return data ?? null;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(() => {
    // Cargar usuario desde localStorage si existe
    try {
      const stored = localStorage.getItem("k-suerte-user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  
  const [loading, setLoading] = useState(true);

  const setUserWithStorage = (newUser: UserProfile | null) => {
    setUser(newUser);
    if (newUser) {
      localStorage.setItem("k-suerte-user", JSON.stringify(newUser));
    } else {
      localStorage.removeItem("k-suerte-user");
    }
  };

  const refreshProfile = async () => {
    const {
      data: { user: authUser },
    } = await supabase.auth.getUser();

    if (!authUser) {
      setUserWithStorage(null);
      return;
    }

    const profile = await fetchProfile(authUser.id);
    const finalUser = profile || {
      id: authUser.id,
      email: authUser.email ?? "",
    };
    setUserWithStorage(finalUser);
  };

  useEffect(() => {
    let mounted = true;

    const init = async () => {
      try {
        await refreshProfile();
      } catch (e) {
        console.error("Auth init error:", e);
      } finally {
        if (mounted) {
          console.log("✅ Auth init completado, setting loading = false");
          setLoading(false);
        }
      }
    };

    init();

    const { data } = supabase.auth.onAuthStateChange(async (_event, session) => {
      console.log("🔄 Auth state change:", _event, session?.user?.email);
      if (session?.user) {
        const profile = await fetchProfile(session.user.id);
        const finalUser = profile || {
          id: session.user.id,
          email: session.user.email ?? "",
        };
        setUserWithStorage(finalUser);
      } else {
        setUserWithStorage(null);
      }
      if (mounted) setLoading(false);
    });

    return () => {
      mounted = false;
      data.subscription.unsubscribe();
    };
  }, []);

  const signUp = async (email: string, password: string, userData: any): Promise<SignUpResult> => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          nombres: userData?.nombres ?? null,
          apellidos: userData?.apellidos ?? null,
          dni: userData?.dni ?? null,
          telefono: userData?.celular ?? null,
          departamento: userData?.departamento ?? null,
          ciudad: userData?.ciudad ?? null,
          direccion: userData?.direccion ?? null,
          genero: userData?.genero ?? null,
          fechaNacimiento: userData?.fechaNacimiento ?? null,
          newsletter: userData?.newsletter ?? null,
        },
      },
    });

    if (error) throw error;
    if (!data.user) throw new Error("No se pudo crear el usuario (user null).");

    if (!data.session) {
      return { needsEmailConfirmation: true, userId: data.user.id, email };
    }

    const payload = {
      id: data.user.id,
      email,
      nombres: userData?.nombres ?? null,
      apellidos: userData?.apellidos ?? null,
      dni: userData?.dni ?? null,
      telefono: userData?.celular ?? null,
      departamento: userData?.departamento ?? null,
      ciudad: userData?.ciudad ?? null,
      direccion: userData?.direccion ?? null,
      activo: true,
      updated_at: new Date().toISOString(),
    };

    const { error: upsertError } = await supabase
      .from("usuarios")
      .upsert(payload, { onConflict: "id" });

    if (upsertError) {
      console.error("upsert usuarios error:", upsertError);
    }

    await refreshProfile();

    return { needsEmailConfirmation: false, userId: data.user.id, email };
  };

  const signIn = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;

    if (data.user) {
      const profile = await fetchProfile(data.user.id);
      const finalUser = profile || {
        id: data.user.id,
        email: data.user.email ?? "",
      };
      setUserWithStorage(finalUser);
    }
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    setUserWithStorage(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut, refreshProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return context;
}