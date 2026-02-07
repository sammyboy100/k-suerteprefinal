// Constantes de navegación

export const MAIN_NAV_ITEMS = [
  { label: "¿Quiénes somos?", href: "/quienes-somos" },
  { label: "Tienda", href: "/tienda" },
  { label: "Eventos", href: "/eventos" },
  { label: "Noticias", href: "/noticias" },
] as const;

export const FOOTER_LEGAL_LINKS = [
  { text: "Términos y condiciones", href: "/terminos" },
  { text: "Políticas de privacidad", href: "/privacidad" },
  { text: "Política de cookies", href: "/cookies" },
  { text: "Reglamento de sorteos", href: "/reglamento" },
  { text: "Libro de Reclamaciones", href: "/libro-reclamaciones" },
] as const;

export const SOCIAL_LINKS = [
  { 
    platform: "instagram", 
    href: "https://instagram.com/ksuerteperu", 
    label: "Instagram" 
  },
  { 
    platform: "facebook", 
    href: "https://facebook.com/ksuerteperu", 
    label: "Facebook" 
  },
  { 
    platform: "tiktok", 
    href: "https://tiktok.com/@ksuerteperu", 
    label: "TikTok" 
  },
] as const;

export const PROTECTED_ROUTES = [
  "/dashboard",
  "/admin",
  "/perfil",
] as const;

export const ADMIN_ROUTES = [
  "/admin",
  "/admin/sorteos",
  "/admin/usuarios",
  "/admin/productos",
  "/admin/noticias",
] as const;
