import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Sparkles,
  User,
  MapPin,
  Phone,
  Heart,
  Shield,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";

const departamentos = [
  "Lima",
  "Arequipa",
  "La Libertad",
  "Piura",
  "Cusco",
  "Lambayeque",
  "Junín",
  "Callao",
  "Áncash",
  "Cajamarca",
  "Loreto",
  "Ica",
  "San Martín",
  "Huánuco",
  "Puno",
  "Ucayali",
  "Tacna",
  "Ayacucho",
  "Amazonas",
  "Apurímac",
  "Huancavelica",
  "Madre de Dios",
  "Moquegua",
  "Pasco",
  "Tumbes",
];

const ciudadesPorDepartamento: Record<string, string[]> = {
  Lima: [
    "Lima",
    "Barranco",
    "Miraflores",
    "San Isidro",
    "Surco",
    "La Molina",
    "Chorrillos",
    "San Borja",
    "Lince",
    "Jesús María",
    "Pueblo Libre",
    "Magdalena",
    "San Miguel",
    "Callao",
    "Ate",
    "Santa Anita",
    "Los Olivos",
    "SJL",
    "Comas",
    "Independencia",
  ],
  Arequipa: ["Arequipa", "Cayma", "Cerro Colorado", "Yanahuara", "Sachaca"],
  "La Libertad": ["Trujillo", "Victor Larco", "Huanchaco", "Moche", "Salaverry"],
  Piura: ["Piura", "Castilla", "Catacaos", "Sullana", "Talara", "Paita"],
  Cusco: ["Cusco", "San Sebastián", "San Jerónimo", "Wanchaq", "Santiago"],
  Lambayeque: [
    "Chiclayo",
    "La Victoria",
    "José Leonardo Ortiz",
    "Lambayeque",
    "Monsefú",
  ],
  Junín: ["Huancayo", "El Tambo", "Chilca", "Tarma", "La Oroya"],
  Callao: ["Callao", "La Punta", "Bellavista", "Carmen de la Legua", "Ventanilla"],
};

const gruposKpop = [
  "BTS",
  "BLACKPINK",
  "TWICE",
  "Stray Kids",
  "ENHYPEN",
  "NewJeans",
  "aespa",
  "LE SSERAFIM",
  "IVE",
  "NCT",
  "EXO",
  "Red Velvet",
  "ITZY",
  "TXT",
  "(G)I-DLE",
  "ATEEZ",
  "SEVENTEEN",
  "GOT7",
  "MAMAMOO",
  "NMIXX",
  "Kep1er",
  "TREASURE",
  "Otro",
];

const redesSociales = [
  "Instagram",
  "TikTok",
  "Twitter/X",
  "Facebook",
  "YouTube",
  "WeVerse",
  "Otra",
];

const Registro = () => {
  const navigate = useNavigate();
  const { signUp } = useAuth();

  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptNewsletter, setAcceptNewsletter] = useState(true);

  const [formData, setFormData] = useState({
    nombres: "",
    apellidos: "",
    email: "",
    dni: "",
    genero: "",
    fechaNacimiento: "",
    ocupacion: "",
    celular: "",
    departamento: "",
    ciudad: "",
    direccion: "",
    referencia: "",
    codigoPostal: "",
    grupoFavorito: "",
    redSocialFavorita: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  const ciudadesDisponibles = useMemo(() => {
    if (!formData.departamento) return [];
    return ciudadesPorDepartamento[formData.departamento] || ["Otra ciudad"];
  }, [formData.departamento]);

  const handleChange =
    (field: keyof typeof formData) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSelectChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === "departamento") {
      setFormData((prev) => ({ ...prev, ciudad: "" }));
    }
  };

  const isStep1Valid =
    !!formData.nombres &&
    !!formData.apellidos &&
    !!formData.email &&
    !!formData.dni &&
    !!formData.genero &&
    !!formData.fechaNacimiento;

  const isStep2Valid =
    !!formData.celular && !!formData.departamento && !!formData.ciudad;

  const isStep3Valid = !!formData.grupoFavorito && !!formData.redSocialFavorita;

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
      // 👇 IMPORTANTE: esperamos el resultado (no va fuera del handleSubmit)
      const result = await signUp(formData.email, formData.password, {
        nombres: formData.nombres,
        apellidos: formData.apellidos,
        dni: formData.dni,
        celular: formData.celular,
        departamento: formData.departamento,
        ciudad: formData.ciudad,
        direccion: formData.direccion,
        newsletter: acceptNewsletter,
        genero: formData.genero,
        fechaNacimiento: formData.fechaNacimiento,
      });

      // Si Supabase exige confirmación de email, normalmente NO habrá sesión activa
      if (result?.needsEmailConfirmation) {
        toast.success(
          "Cuenta creada. Revisa tu correo para confirmar y luego inicia sesión."
        );
        navigate("/login");
        return;
      }

      toast.success("¡Cuenta creada exitosamente! Bienvenido a K-Suerte");
      navigate("/dashboard");
    } catch (error: any) {
      const msg =
        error?.message ||
        error?.error_description ||
        "Error al registrarse";
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decorations (igual al login) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-primary/30 to-transparent blur-3xl"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-accent/20 to-transparent blur-3xl"
        />

        <motion.div
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-20 text-4xl"
        >
          ⭐
        </motion.div>
        <motion.div
          animate={{ y: [10, -10, 10] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-32 right-20 text-4xl"
        >
          🎤
        </motion.div>
        <motion.div
          animate={{ y: [-5, 15, -5] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-40 right-32 text-3xl"
        >
          💜
        </motion.div>
        <motion.div
          animate={{ y: [5, -10, 5] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-40 left-32 text-3xl"
        >
          ✨
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md z-10"
      >
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-foreground/70 hover:text-foreground mb-6 transition-colors font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al inicio
        </Link>

        <Card className="bg-card/95 backdrop-blur-xl border-border/50 shadow-2xl overflow-hidden">
          <div className="h-1.5 bg-gradient-to-r from-primary via-accent to-primary" />

          <CardHeader className="text-center pb-2">
            <CardTitle className="text-3xl font-space text-foreground">
              K-<span className="text-gradient-primary">SUERTE</span>
            </CardTitle>
            <CardDescription className="text-base text-foreground/60">
              Únete y participa en sorteos exclusivos
            </CardDescription>

            {/* Progress */}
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
            <p className="text-xs text-foreground/60 mt-2">
              Paso {step} de 4:{" "}
              {step === 1
                ? "Datos personales"
                : step === 2
                ? "Ubicación"
                : step === 3
                ? "Preferencias"
                : "Seguridad"}
            </p>
          </CardHeader>

          <CardContent className="pt-4">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* STEP 1 */}
              {step === 1 && (
                <div className="space-y-5">
                  <div className="flex items-center gap-2 text-primary">
                    <User className="w-4 h-4" />
                    <p className="text-sm font-semibold">Datos Personales</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-foreground">
                        Nombres *
                      </Label>
                      <Input
                        value={formData.nombres}
                        onChange={handleChange("nombres")}
                        placeholder="Tus nombres"
                        className="bg-muted/50 border-border text-foreground placeholder:text-muted-foreground h-11"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-foreground">
                        Apellidos *
                      </Label>
                      <Input
                        value={formData.apellidos}
                        onChange={handleChange("apellidos")}
                        placeholder="Tus apellidos"
                        className="bg-muted/50 border-border text-foreground placeholder:text-muted-foreground h-11"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-foreground">
                      Correo electrónico *
                    </Label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={handleChange("email")}
                      placeholder="tu@email.com"
                      className="bg-muted/50 border-border text-foreground placeholder:text-muted-foreground h-11"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-foreground">
                        DNI *
                      </Label>
                      <Input
                        value={formData.dni}
                        onChange={handleChange("dni")}
                        placeholder="12345678"
                        maxLength={8}
                        pattern="[0-9]{8}"
                        className="bg-muted/50 border-border text-foreground placeholder:text-muted-foreground h-11"
                        required
                      />
                      <p className="text-xs text-foreground/60">8 dígitos</p>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-foreground">
                        Género *
                      </Label>
                      <Select
                        value={formData.genero}
                        onValueChange={(v) => handleSelectChange("genero", v)}
                      >
                        <SelectTrigger className="bg-muted/50 border-border text-foreground h-11">
                          <SelectValue placeholder="Selecciona" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="femenino">Femenino</SelectItem>
                          <SelectItem value="masculino">Masculino</SelectItem>
                          <SelectItem value="otro">Otro</SelectItem>
                          <SelectItem value="prefiero_no_decir">
                            Prefiero no decir
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-foreground">
                        Fecha de nacimiento *
                      </Label>
                      <Input
                        type="date"
                        value={formData.fechaNacimiento}
                        onChange={handleChange("fechaNacimiento")}
                        className="bg-muted/50 border-border text-foreground h-11"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-foreground">
                        Ocupación
                      </Label>
                      <Select
                        value={formData.ocupacion}
                        onValueChange={(v) =>
                          handleSelectChange("ocupacion", v)
                        }
                      >
                        <SelectTrigger className="bg-muted/50 border-border text-foreground h-11">
                          <SelectValue placeholder="Selecciona" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="estudiante">Estudiante</SelectItem>
                          <SelectItem value="profesional">Profesional</SelectItem>
                          <SelectItem value="emprendedor">Emprendedor</SelectItem>
                          <SelectItem value="freelancer">Freelancer</SelectItem>
                          <SelectItem value="ama_de_casa">Ama de casa</SelectItem>
                          <SelectItem value="otro">Otro</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="ksuerte"
                    className="w-full h-12 text-base font-semibold"
                    onClick={() => setStep(2)}
                    disabled={!isStep1Valid}
                  >
                    Continuar
                  </Button>

                  <div className="mt-2 text-center text-sm">
                    <span className="text-foreground/60">
                      ¿Ya tienes cuenta?{" "}
                    </span>
                    <Link
                      to="/login"
                      className="text-primary hover:underline font-semibold"
                    >
                      Inicia sesión
                    </Link>
                  </div>
                </div>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <div className="space-y-5">
                  <div className="flex items-center gap-2 text-primary">
                    <MapPin className="w-4 h-4" />
                    <p className="text-sm font-semibold">Ubicación y Contacto</p>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-foreground">
                      Celular *
                    </Label>
                    <Input
                      value={formData.celular}
                      onChange={handleChange("celular")}
                      placeholder="999888777"
                      maxLength={9}
                      pattern="[0-9]{9}"
                      className="bg-muted/50 border-border text-foreground placeholder:text-muted-foreground h-11"
                      required
                    />
                    <p className="text-xs text-foreground/60 flex items-center gap-1">
                      <Phone className="w-3 h-3" /> 9 dígitos
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-foreground">
                        Departamento *
                      </Label>
                      <Select
                        value={formData.departamento}
                        onValueChange={(v) =>
                          handleSelectChange("departamento", v)
                        }
                      >
                        <SelectTrigger className="bg-muted/50 border-border text-foreground h-11">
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
                      <Label className="text-sm font-semibold text-foreground">
                        Ciudad/Distrito *
                      </Label>
                      <Select
                        value={formData.ciudad}
                        onValueChange={(v) =>
                          handleSelectChange("ciudad", v)
                        }
                        disabled={!formData.departamento}
                      >
                        <SelectTrigger className="bg-muted/50 border-border text-foreground h-11">
                          <SelectValue
                            placeholder={
                              formData.departamento
                                ? "Selecciona"
                                : "Elige depto primero"
                            }
                          />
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
                    <Label className="text-sm font-semibold text-foreground">
                      Dirección
                    </Label>
                    <Input
                      value={formData.direccion}
                      onChange={handleChange("direccion")}
                      placeholder="Av. Principal 123"
                      className="bg-muted/50 border-border text-foreground placeholder:text-muted-foreground h-11"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-foreground">
                        Referencia
                      </Label>
                      <Input
                        value={formData.referencia}
                        onChange={handleChange("referencia")}
                        placeholder="Cerca de..."
                        className="bg-muted/50 border-border text-foreground placeholder:text-muted-foreground h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-foreground">
                        Código postal
                      </Label>
                      <Input
                        value={formData.codigoPostal}
                        onChange={handleChange("codigoPostal")}
                        placeholder="15001"
                        maxLength={5}
                        className="bg-muted/50 border-border text-foreground placeholder:text-muted-foreground h-11"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      className="flex-1 h-12 font-semibold"
                      onClick={() => setStep(1)}
                    >
                      Atrás
                    </Button>
                    <Button
                      type="button"
                      variant="ksuerte"
                      className="flex-1 h-12 text-base font-semibold"
                      onClick={() => setStep(3)}
                      disabled={!isStep2Valid}
                    >
                      Continuar
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <div className="space-y-5">
                  <div className="flex items-center gap-2 text-primary">
                    <Heart className="w-4 h-4" />
                    <p className="text-sm font-semibold">Preferencias</p>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-foreground">
                      Grupo/Artista favorito *
                    </Label>
                    <Select
                      value={formData.grupoFavorito}
                      onValueChange={(v) =>
                        handleSelectChange("grupoFavorito", v)
                      }
                    >
                      <SelectTrigger className="bg-muted/50 border-border text-foreground h-11">
                        <SelectValue placeholder="Selecciona" />
                      </SelectTrigger>
                      <SelectContent>
                        {gruposKpop.map((g) => (
                          <SelectItem key={g} value={g.toLowerCase()}>
                            {g}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-foreground">
                      Red social favorita *
                    </Label>
                    <Select
                      value={formData.redSocialFavorita}
                      onValueChange={(v) =>
                        handleSelectChange("redSocialFavorita", v)
                      }
                    >
                      <SelectTrigger className="bg-muted/50 border-border text-foreground h-11">
                        <SelectValue placeholder="Selecciona" />
                      </SelectTrigger>
                      <SelectContent>
                        {redesSociales.map((r) => (
                          <SelectItem key={r} value={r.toLowerCase()}>
                            {r}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-primary/10 border border-primary/20">
                    <Checkbox
                      id="newsletter"
                      checked={acceptNewsletter}
                      onCheckedChange={(checked) =>
                        setAcceptNewsletter(checked as boolean)
                      }
                    />
                    <label
                      htmlFor="newsletter"
                      className="text-sm text-foreground/70 cursor-pointer"
                    >
                      <span className="text-foreground font-semibold">
                        Quiero recibir noticias K-pop
                      </span>
                      <br />
                      Comebacks, eventos exclusivos y ofertas especiales
                    </label>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      className="flex-1 h-12 font-semibold"
                      onClick={() => setStep(2)}
                    >
                      Atrás
                    </Button>
                    <Button
                      type="button"
                      variant="ksuerte"
                      className="flex-1 h-12 text-base font-semibold"
                      onClick={() => setStep(4)}
                      disabled={!isStep3Valid}
                    >
                      Continuar
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 4 */}
              {step === 4 && (
                <div className="space-y-5">
                  <div className="flex items-center gap-2 text-primary">
                    <Shield className="w-4 h-4" />
                    <p className="text-sm font-semibold">Seguridad</p>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-foreground">
                      Contraseña *
                    </Label>
                    <div className="relative">
                      <Input
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onChange={handleChange("password")}
                        placeholder="••••••••"
                        minLength={8}
                        className="bg-muted/50 border-border text-foreground placeholder:text-muted-foreground pr-10 h-11"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    <p className="text-xs text-foreground/60">
                      Mínimo 8 caracteres
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-foreground">
                      Confirmar contraseña *
                    </Label>
                    <Input
                      type="password"
                      value={formData.confirmPassword}
                      onChange={handleChange("confirmPassword")}
                      placeholder="••••••••"
                      className="bg-muted/50 border-border text-foreground placeholder:text-muted-foreground h-11"
                      required
                    />
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-muted/30 border border-border/60">
                    <Checkbox
                      id="terms"
                      checked={acceptTerms}
                      onCheckedChange={(checked) =>
                        setAcceptTerms(checked as boolean)
                      }
                    />
                    <label
                      htmlFor="terms"
                      className="text-sm text-foreground/70 cursor-pointer"
                    >
                      Acepto los{" "}
                      <Link
                        to="/terminos"
                        className="text-primary hover:underline font-semibold"
                      >
                        Términos y Condiciones
                      </Link>{" "}
                      y la{" "}
                      <Link
                        to="/privacidad"
                        className="text-primary hover:underline font-semibold"
                      >
                        Política de Privacidad
                      </Link>
                    </label>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      className="flex-1 h-12 font-semibold"
                      onClick={() => setStep(3)}
                    >
                      Atrás
                    </Button>
                    <Button
                      variant="ksuerte"
                      className="flex-1 h-12 text-base font-semibold"
                      type="submit"
                      disabled={isLoading || !acceptTerms}
                    >
                      {isLoading ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        >
                          <Sparkles className="w-5 h-5" />
                        </motion.div>
                      ) : (
                        "Crear Cuenta"
                      )}
                    </Button>
                  </div>

                  <div className="mt-2 text-center text-sm">
                    <span className="text-foreground/60">
                      ¿Ya tienes cuenta?{" "}
                    </span>
                    <Link
                      to="/login"
                      className="text-primary hover:underline font-semibold"
                    >
                      Inicia sesión
                    </Link>
                  </div>
                </div>
              )}
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default Registro;
