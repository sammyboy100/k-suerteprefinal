import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Eye, EyeOff, ArrowLeft, CheckCircle, Sparkles, User, Phone, MapPin, Heart, Shield, Music, Globe } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";

const departamentos = [
  "Lima", "Arequipa", "La Libertad", "Piura", "Cusco", "Lambayeque", 
  "Junín", "Callao", "Áncash", "Cajamarca", "Loreto", "Ica", 
  "San Martín", "Huánuco", "Puno", "Ucayali", "Tacna", "Ayacucho",
  "Amazonas", "Apurímac", "Huancavelica", "Madre de Dios", "Moquegua", "Pasco", "Tumbes"
];

const ciudadesPorDepartamento: Record<string, string[]> = {
  "Lima": ["Lima", "Barranco", "Miraflores", "San Isidro", "Surco", "La Molina", "Chorrillos", "San Borja", "Lince", "Jesús María", "Pueblo Libre", "Magdalena", "San Miguel", "Callao", "Ate", "Santa Anita", "Los Olivos", "SJL", "Comas", "Independencia"],
  "Arequipa": ["Arequipa", "Cayma", "Cerro Colorado", "Yanahuara", "Sachaca", "Miraflores", "Paucarpata"],
  "La Libertad": ["Trujillo", "Victor Larco", "Huanchaco", "Moche", "Salaverry"],
  "Piura": ["Piura", "Castilla", "Catacaos", "Sullana", "Talara", "Paita"],
  "Cusco": ["Cusco", "San Sebastián", "San Jerónimo", "Wanchaq", "Santiago"],
  "Lambayeque": ["Chiclayo", "La Victoria", "José Leonardo Ortiz", "Lambayeque", "Monsefú"],
  "Junín": ["Huancayo", "El Tambo", "Chilca", "Tarma", "La Oroya"],
  "Callao": ["Callao", "La Punta", "Bellavista", "Carmen de la Legua", "Ventanilla"],
};

const gruposKpop = [
  "BTS", "BLACKPINK", "TWICE", "Stray Kids", "ENHYPEN", "NewJeans", 
  "aespa", "LE SSERAFIM", "IVE", "NCT", "EXO", "Red Velvet", 
  "ITZY", "TXT", "(G)I-DLE", "ATEEZ", "SEVENTEEN", "GOT7",
  "MAMAMOO", "NMIXX", "Kep1er", "TREASURE", "Otro"
];

const redesSociales = [
  "Instagram", "TikTok", "Twitter/X", "Facebook", "YouTube", "WeVerse", "Otra"
];

const ocupaciones = [
  "Estudiante", "Profesional", "Emprendedor", "Freelancer", "Ama de casa", "Otro"
];

const Registro = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptNewsletter, setAcceptNewsletter] = useState(true);
  const navigate = useNavigate();
  const { signUp } = useAuth();
  
  const [formData, setFormData] = useState({
    nombres: "",
    apellidos: "",
    email: "",
    dni: "",
    genero: "",
    celular: "",
    telefonoFijo: "",
    fechaNacimiento: "",
    departamento: "",
    ciudad: "",
    direccion: "",
    referencia: "",
    codigoPostal: "",
    ocupacion: "",
    grupoFavorito: "",
    redSocialFavorita: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  const ciudadesDisponibles = formData.departamento ? (ciudadesPorDepartamento[formData.departamento] || ["Otra ciudad"]) : [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast.error("Las contraseñas no coinciden");
      return;
    }
    
    if (!acceptTerms) {
      toast.error("Debes aceptar los términos y condiciones");
      return;
    }

    if (formData.dni.length !== 8) {
      toast.error("El DNI debe tener 8 dígitos");
      return;
    }

    if (formData.celular.length !== 9) {
      toast.error("El celular debe tener 9 dígitos");
      return;
    }
    
    setIsLoading(true);
    
      try {
        await signUp(formData.email, formData.password, {
          nombres: formData.nombres,
          apellidos: formData.apellidos,
          dni: formData.dni,
          celular: formData.celular,
          departamento: formData.departamento,
          ciudad: formData.ciudad,
          direccion: formData.direccion,
        });
      toast.success("¡Cuenta creada exitosamente! Bienvenido a K-Suerte");
      navigate("/dashboard");
      } catch (error: any) {
        toast.error(error.message || "Error al registrarse");
      } finally {
        setIsLoading(false);
      }
  };

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSelectChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Reset ciudad when departamento changes
    if (field === "departamento") {
      setFormData((prev) => ({ ...prev, ciudad: "" }));
    }
  };

  const isStep1Valid = formData.nombres && formData.apellidos && formData.email && formData.dni && formData.genero;
  const isStep2Valid = formData.celular && formData.fechaNacimiento && formData.departamento && formData.ciudad;
  const isStep3Valid = formData.grupoFavorito && formData.redSocialFavorita;

  return (
    <div className="w-full min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-primary/20 to-transparent blur-3xl"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-accent/10 to-transparent blur-3xl"
        />
        {/* Floating K-pop elements */}
        <motion.div
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-10 text-4xl opacity-20"
        >
          💜
        </motion.div>
        <motion.div
          animate={{ y: [10, -10, 10] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 right-10 text-4xl opacity-20"
        >
          🎵
        </motion.div>
        <motion.div
          animate={{ y: [-5, 15, -5] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-40 right-20 text-3xl opacity-20"
        >
          ✨
        </motion.div>
        <motion.div
          animate={{ y: [5, -15, 5] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-40 left-20 text-3xl opacity-20"
        >
          🎤
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg z-10"
      >
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Volver al inicio
        </Link>

        <Card className="glass-dark border-white/10 overflow-hidden">
          {/* Decorative top bar */}
          <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary" />
          
          <CardHeader className="text-center pb-2">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <CardTitle className="text-3xl font-space">
                K-<span className="text-gradient-primary">SUERTE</span>
              </CardTitle>
            </motion.div>
            <CardDescription className="text-base">
              Únete y participa en sorteos exclusivos
            </CardDescription>
            
            {/* Progress indicator */}
            <div className="flex items-center justify-center gap-2 mt-4">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className={`h-2 rounded-full transition-all ${
                    s === step 
                      ? "w-8 bg-primary" 
                      : s < step 
                        ? "w-2 bg-primary" 
                        : "w-2 bg-muted"
                  }`}
                />
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Paso {step} de 4: {step === 1 ? "Datos personales" : step === 2 ? "Ubicación" : step === 3 ? "Preferencias K-pop" : "Seguridad"}
            </p>
          </CardHeader>
          
          <CardContent className="pt-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Step 1: Personal Data */}
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="flex items-center gap-2 text-primary mb-4">
                    <User className="w-5 h-5" />
                    <span className="font-medium">Datos Personales</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="nombres">Nombres *</Label>
                      <Input
                        id="nombres"
                        type="text"
                        placeholder="Tus nombres"
                        value={formData.nombres}
                        onChange={handleChange("nombres")}
                        className="bg-background/50"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="apellidos">Apellidos *</Label>
                      <Input
                        id="apellidos"
                        type="text"
                        placeholder="Tus apellidos"
                        value={formData.apellidos}
                        onChange={handleChange("apellidos")}
                        className="bg-background/50"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Correo electrónico *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="tu@email.com"
                      value={formData.email}
                      onChange={handleChange("email")}
                      className="bg-background/50"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="dni">DNI *</Label>
                      <Input
                        id="dni"
                        type="text"
                        placeholder="12345678"
                        value={formData.dni}
                        onChange={handleChange("dni")}
                        className="bg-background/50"
                        maxLength={8}
                        pattern="[0-9]{8}"
                        required
                      />
                      <p className="text-xs text-muted-foreground">8 dígitos</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="genero">Género *</Label>
                      <Select onValueChange={(value) => handleSelectChange("genero", value)}>
                        <SelectTrigger className="bg-background/50">
                          <SelectValue placeholder="Selecciona" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="femenino">Femenino</SelectItem>
                          <SelectItem value="masculino">Masculino</SelectItem>
                          <SelectItem value="otro">Otro</SelectItem>
                          <SelectItem value="prefiero_no_decir">Prefiero no decir</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fechaNacimiento">Fecha de nacimiento *</Label>
                      <Input
                        id="fechaNacimiento"
                        type="date"
                        value={formData.fechaNacimiento}
                        onChange={handleChange("fechaNacimiento")}
                        className="bg-background/50"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ocupacion">Ocupación</Label>
                      <Select onValueChange={(value) => handleSelectChange("ocupacion", value)}>
                        <SelectTrigger className="bg-background/50">
                          <SelectValue placeholder="Selecciona" />
                        </SelectTrigger>
                        <SelectContent>
                          {ocupaciones.map((ocu) => (
                            <SelectItem key={ocu} value={ocu.toLowerCase()}>
                              {ocu}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Button 
                    type="button"
                    variant="ksuerte" 
                    className="w-full"
                    onClick={() => setStep(2)}
                    disabled={!isStep1Valid}
                  >
                    Continuar
                  </Button>
                </motion.div>
              )}

              {/* Step 2: Location & Contact */}
              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="flex items-center gap-2 text-primary mb-4">
                    <MapPin className="w-5 h-5" />
                    <span className="font-medium">Ubicación y Contacto</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="celular">Celular *</Label>
                      <Input
                        id="celular"
                        type="tel"
                        placeholder="999 888 777"
                        value={formData.celular}
                        onChange={handleChange("celular")}
                        className="bg-background/50"
                        maxLength={9}
                        pattern="[0-9]{9}"
                        required
                      />
                      <p className="text-xs text-muted-foreground">9 dígitos</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="telefonoFijo">Teléfono fijo</Label>
                      <Input
                        id="telefonoFijo"
                        type="tel"
                        placeholder="01 234 5678"
                        value={formData.telefonoFijo}
                        onChange={handleChange("telefonoFijo")}
                        className="bg-background/50"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="departamento">Departamento *</Label>
                      <Select onValueChange={(value) => handleSelectChange("departamento", value)}>
                        <SelectTrigger className="bg-background/50">
                          <SelectValue placeholder="Selecciona" />
                        </SelectTrigger>
                        <SelectContent>
                          {departamentos.map((dep) => (
                            <SelectItem key={dep} value={dep}>
                              {dep}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ciudad">Ciudad/Distrito *</Label>
                      <Select 
                        onValueChange={(value) => handleSelectChange("ciudad", value)}
                        disabled={!formData.departamento}
                      >
                        <SelectTrigger className="bg-background/50">
                          <SelectValue placeholder={formData.departamento ? "Selecciona" : "Elige depto primero"} />
                        </SelectTrigger>
                        <SelectContent>
                          {ciudadesDisponibles.map((ciu) => (
                            <SelectItem key={ciu} value={ciu}>
                              {ciu}
                            </SelectItem>
                          ))}
                          <SelectItem value="otra">Otra ciudad</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="direccion">Dirección completa</Label>
                    <Input
                      id="direccion"
                      type="text"
                      placeholder="Av. Principal 123, Urbanización"
                      value={formData.direccion}
                      onChange={handleChange("direccion")}
                      className="bg-background/50"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="referencia">Referencia</Label>
                      <Input
                        id="referencia"
                        type="text"
                        placeholder="Cerca de..."
                        value={formData.referencia}
                        onChange={handleChange("referencia")}
                        className="bg-background/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="codigoPostal">Código postal</Label>
                      <Input
                        id="codigoPostal"
                        type="text"
                        placeholder="15001"
                        value={formData.codigoPostal}
                        onChange={handleChange("codigoPostal")}
                        className="bg-background/50"
                        maxLength={5}
                      />
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Phone className="w-3 h-3" />
                    Tu dirección es importante para el envío de premios físicos
                  </p>

                  <div className="flex gap-3">
                    <Button 
                      type="button"
                      variant="outline" 
                      className="flex-1"
                      onClick={() => setStep(1)}
                    >
                      Atrás
                    </Button>
                    <Button 
                      type="button"
                      variant="ksuerte" 
                      className="flex-1"
                      onClick={() => setStep(3)}
                      disabled={!isStep2Valid}
                    >
                      Continuar
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: K-pop Preferences */}
              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="flex items-center gap-2 text-primary mb-4">
                    <Heart className="w-5 h-5" />
                    <span className="font-medium">Tus Preferencias K-pop</span>
                  </div>

                  <div className="bg-accent/10 rounded-lg p-3 mb-4">
                    <p className="text-sm text-muted-foreground">
                      🎵 Cuéntanos sobre tus gustos para personalizar tu experiencia y enviarte sorteos relevantes
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="grupoFavorito">Grupo/Artista favorito *</Label>
                    <Select onValueChange={(value) => handleSelectChange("grupoFavorito", value)}>
                      <SelectTrigger className="bg-background/50">
                        <SelectValue placeholder="¿Quién es tu bias?" />
                      </SelectTrigger>
                      <SelectContent>
                        {gruposKpop.map((grupo) => (
                          <SelectItem key={grupo} value={grupo.toLowerCase()}>
                            {grupo}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="redSocialFavorita">Red social favorita *</Label>
                    <Select onValueChange={(value) => handleSelectChange("redSocialFavorita", value)}>
                      <SelectTrigger className="bg-background/50">
                        <SelectValue placeholder="¿Dónde pasas más tiempo?" />
                      </SelectTrigger>
                      <SelectContent>
                        {redesSociales.map((red) => (
                          <SelectItem key={red} value={red.toLowerCase()}>
                            {red}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="username">Nombre de usuario (para la comunidad)</Label>
                    <Input
                      id="username"
                      type="text"
                      placeholder="@tu_username"
                      value={formData.username}
                      onChange={handleChange("username")}
                      className="bg-background/50"
                    />
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Globe className="w-3 h-3" />
                      Este nombre será visible para otros miembros
                    </p>
                  </div>

                  {/* Newsletter opt-in */}
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-primary/10">
                    <Checkbox
                      id="newsletter"
                      checked={acceptNewsletter}
                      onCheckedChange={(checked) => setAcceptNewsletter(checked as boolean)}
                    />
                    <label htmlFor="newsletter" className="text-sm text-muted-foreground cursor-pointer">
                      <span className="text-foreground font-medium">Quiero recibir noticias K-pop</span>
                      <br />
                      Comebacks, eventos exclusivos y ofertas especiales
                    </label>
                  </div>

                  <div className="flex gap-3">
                    <Button 
                      type="button"
                      variant="outline" 
                      className="flex-1"
                      onClick={() => setStep(2)}
                    >
                      Atrás
                    </Button>
                    <Button 
                      type="button"
                      variant="ksuerte" 
                      className="flex-1"
                      onClick={() => setStep(4)}
                      disabled={!isStep3Valid}
                    >
                      Continuar
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Security */}
              {step === 4 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="flex items-center gap-2 text-primary mb-4">
                    <Shield className="w-5 h-5" />
                    <span className="font-medium">Crea tu contraseña</span>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="password">Contraseña *</Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={handleChange("password")}
                        className="bg-background/50 pr-10"
                        minLength={8}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground">Mínimo 8 caracteres</p>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirmar contraseña *</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={handleChange("confirmPassword")}
                      className="bg-background/50"
                      required
                    />
                  </div>

                  {/* Terms and conditions */}
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                    <Checkbox
                      id="terms"
                      checked={acceptTerms}
                      onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
                    />
                    <label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer">
                      Acepto los{" "}
                      <Link to="#" className="text-primary hover:underline">
                        Términos y Condiciones
                      </Link>{" "}
                      y la{" "}
                      <Link to="#" className="text-primary hover:underline">
                        Política de Privacidad
                      </Link>
                    </label>
                  </div>

                  {/* Benefits */}
                  <div className="bg-primary/10 rounded-lg p-4 space-y-2">
                    <p className="text-sm font-medium text-primary flex items-center gap-2">
                      <Music className="w-4 h-4" />
                      Al registrarte obtienes:
                    </p>
                    <div className="space-y-1">
                      {[
                        "Acceso a sorteos exclusivos K-pop",
                        "Descuentos especiales en la tienda",
                        "Notificaciones de nuevos premios",
                        "Puntos por cada participación",
                        "Contenido exclusivo de artistas"
                      ].map((benefit) => (
                        <div key={benefit} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button 
                      type="button"
                      variant="outline" 
                      className="flex-1"
                      onClick={() => setStep(3)}
                    >
                      Atrás
                    </Button>
                    <Button 
                      variant="ksuerte" 
                      className="flex-1" 
                      type="submit"
                      disabled={isLoading || !acceptTerms}
                    >
                      {isLoading ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        >
                          <Sparkles className="w-5 h-5" />
                        </motion.div>
                      ) : (
                        "Crear Cuenta"
                      )}
                    </Button>
                  </div>
                </motion.div>
              )}
            </form>

            <div className="mt-6 text-center text-sm">
              <span className="text-muted-foreground">¿Ya tienes cuenta? </span>
              <Link to="/login" className="text-primary hover:underline font-medium">
                Inicia sesión
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default Registro;
