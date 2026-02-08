import { useEffect, useState } from "react";
import { Pencil, Check, X, Plus, Trash2, Trophy, Gift, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";

type Tier = "Gratis" | "Premium" | "VIP";

interface PrizeRow {
  id: number;
  name: string;
  description: string;
  value: string;
}

interface WinnerRow {
  id: number;
  name: string;
  prize: string;
  date: string;
}

interface BenefitRow {
  id: number;
  title: string;
  description: string;
  tier: Tier;
}

export const EditableContent = () => {
  const [loading, setLoading] = useState(true);

  const [prizes, setPrizes] = useState<PrizeRow[]>([]);
  const [winners, setWinners] = useState<WinnerRow[]>([]);
  const [benefits, setBenefits] = useState<BenefitRow[]>([]);

  const [editingPrize, setEditingPrize] = useState<number | null>(null);
  const [editingWinner, setEditingWinner] = useState<number | null>(null);
  const [editingBenefit, setEditingBenefit] = useState<number | null>(null);

  // --------- LOAD ALL ----------
  const loadAll = async () => {
    setLoading(true);
    try {
      const [pRes, wRes, bRes] = await Promise.all([
        supabase.from("premios").select("*").order("created_at", { ascending: false }),
        supabase.from("ganadores").select("*").order("created_at", { ascending: false }),
        supabase.from("beneficios").select("*").order("created_at", { ascending: false }),
      ]);

      if (pRes.error) throw pRes.error;
      if (wRes.error) throw wRes.error;
      if (bRes.error) throw bRes.error;

      setPrizes((pRes.data as PrizeRow[]) || []);
      setWinners((wRes.data as WinnerRow[]) || []);
      setBenefits((bRes.data as BenefitRow[]) || []);
    } catch (err: any) {
      console.error(err);
      toast.error(err?.message || "Error cargando datos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  let mounted = true;

  const boot = async () => {
    // 1) Espera sesión
    const { data } = await supabase.auth.getSession();
    const session = data.session;

    // Si NO hay sesión, no cargues nada
    if (!session) {
      setLoading(false);
      return;
    }

    // 2) Carga datos
    if (mounted) await loadAll();
  };

  boot();

  // 3) Cleanup para evitar setState si se desmonta
  return () => {
    mounted = false;
  };
}, []);

  // --------- PRIZES ----------
  const handleAddPrize = async () => {
    try {
      const payload = {
        name: "Nuevo Premio",
        description: "Descripción del premio",
        value: "S/0",
      };

      const { data, error } = await supabase
        .from("premios")
        .insert(payload)
        .select()
        .single();

      if (error) throw error;

      setPrizes((prev) => [data as PrizeRow, ...prev]);
      setEditingPrize((data as PrizeRow).id);
      toast.success("Premio creado");
    } catch (err: any) {
      console.error(err);
      toast.error(err?.message || "No se pudo crear el premio");
    }
  };

  const handleSavePrize = async (id: number, updates: Partial<PrizeRow>) => {
    try {
      const { data, error } = await supabase
        .from("premios")
        .update(updates)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;

      setPrizes((prev) => prev.map((p) => (p.id === id ? (data as PrizeRow) : p)));
      setEditingPrize(null);
      toast.success("Premio actualizado correctamente");
    } catch (err: any) {
      console.error(err);
      toast.error(err?.message || "No se pudo actualizar el premio");
    }
  };

  const handleDeletePrize = async (id: number) => {
    try {
      const { error } = await supabase.from("premios").delete().eq("id", id);
      if (error) throw error;

      setPrizes((prev) => prev.filter((p) => p.id !== id));
      toast.success("Premio eliminado");
    } catch (err: any) {
      console.error(err);
      toast.error(err?.message || "No se pudo eliminar el premio");
    }
  };

  // --------- WINNERS ----------
  const handleAddWinner = async () => {
    try {
      const payload = {
        name: "Nuevo Ganador",
        prize: "Premio",
        date: new Date().toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" }),
      };

      const { data, error } = await supabase
        .from("ganadores")
        .insert(payload)
        .select()
        .single();

      if (error) throw error;

      setWinners((prev) => [data as WinnerRow, ...prev]);
      setEditingWinner((data as WinnerRow).id);
      toast.success("Ganador creado");
    } catch (err: any) {
      console.error(err);
      toast.error(err?.message || "No se pudo crear el ganador");
    }
  };

  const handleSaveWinner = async (id: number, updates: Partial<WinnerRow>) => {
    try {
      const { data, error } = await supabase
        .from("ganadores")
        .update(updates)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;

      setWinners((prev) => prev.map((w) => (w.id === id ? (data as WinnerRow) : w)));
      setEditingWinner(null);
      toast.success("Ganador actualizado correctamente");
    } catch (err: any) {
      console.error(err);
      toast.error(err?.message || "No se pudo actualizar el ganador");
    }
  };

  const handleDeleteWinner = async (id: number) => {
    try {
      const { error } = await supabase.from("ganadores").delete().eq("id", id);
      if (error) throw error;

      setWinners((prev) => prev.filter((w) => w.id !== id));
      toast.success("Ganador eliminado");
    } catch (err: any) {
      console.error(err);
      toast.error(err?.message || "No se pudo eliminar el ganador");
    }
  };

  // --------- BENEFITS ----------
  const handleAddBenefit = async () => {
    try {
      const payload: Omit<BenefitRow, "id"> = {
        title: "Nuevo Beneficio",
        description: "Descripción del beneficio",
        tier: "Gratis",
      };

      const { data, error } = await supabase
        .from("beneficios")
        .insert(payload)
        .select()
        .single();

      if (error) throw error;

      setBenefits((prev) => [data as BenefitRow, ...prev]);
      setEditingBenefit((data as BenefitRow).id);
      toast.success("Beneficio creado");
    } catch (err: any) {
      console.error(err);
      toast.error(err?.message || "No se pudo crear el beneficio");
    }
  };

  const handleSaveBenefit = async (id: number, updates: Partial<BenefitRow>) => {
    try {
      const { data, error } = await supabase
        .from("beneficios")
        .update(updates)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;

      setBenefits((prev) => prev.map((b) => (b.id === id ? (data as BenefitRow) : b)));
      setEditingBenefit(null);
      toast.success("Beneficio actualizado correctamente");
    } catch (err: any) {
      console.error(err);
      toast.error(err?.message || "No se pudo actualizar el beneficio");
    }
  };

  const handleDeleteBenefit = async (id: number) => {
    try {
      const { error } = await supabase.from("beneficios").delete().eq("id", id);
      if (error) throw error;

      setBenefits((prev) => prev.filter((b) => b.id !== id));
      toast.success("Beneficio eliminado");
    } catch (err: any) {
      console.error(err);
      toast.error(err?.message || "No se pudo eliminar el beneficio");
    }
  };

  if (loading) {
    return (
      <div className="p-6 text-sm text-muted-foreground">
        Cargando contenido...
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      {/* Prizes Section */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-primary" />
            Premios Activos
          </CardTitle>
          <div className="flex gap-2">
            <Button onClick={loadAll} variant="outline" size="sm">
              Recargar
            </Button>
            <Button onClick={handleAddPrize} variant="outline" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Agregar Premio
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {prizes.map((prize) => (
            <div key={prize.id} className="p-4 bg-muted/30 rounded-lg">
              {editingPrize === prize.id ? (
                <PrizeEditForm
                  prize={prize}
                  onSave={(updates) => handleSavePrize(prize.id, updates)}
                  onCancel={() => setEditingPrize(null)}
                />
              ) : (
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">{prize.name}</h4>
                    <p className="text-sm text-muted-foreground">{prize.description}</p>
                    <Badge variant="secondary" className="mt-2">{prize.value}</Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon" onClick={() => setEditingPrize(prize.id)}>
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive"
                      onClick={() => handleDeletePrize(prize.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
          {prizes.length === 0 && (
            <p className="text-sm text-muted-foreground">Aún no hay premios.</p>
          )}
        </CardContent>
      </Card>

      {/* Winners Section */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Gift className="w-5 h-5 text-accent" />
            Ganadores Recientes
          </CardTitle>
          <Button onClick={handleAddWinner} variant="outline" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Agregar Ganador
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {winners.map((winner) => (
            <div key={winner.id} className="p-4 bg-muted/30 rounded-lg">
              {editingWinner === winner.id ? (
                <WinnerEditForm
                  winner={winner}
                  onSave={(updates) => handleSaveWinner(winner.id, updates)}
                  onCancel={() => setEditingWinner(null)}
                />
              ) : (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
                      {winner.name?.charAt(0) ?? "?"}
                    </div>
                    <div>
                      <h4 className="font-medium">{winner.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        Ganó: {winner.prize} • {winner.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon" onClick={() => setEditingWinner(winner.id)}>
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive"
                      onClick={() => handleDeleteWinner(winner.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
          {winners.length === 0 && (
            <p className="text-sm text-muted-foreground">Aún no hay ganadores.</p>
          )}
        </CardContent>
      </Card>

      {/* Benefits Section */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Star className="w-5 h-5 text-accent" />
            Beneficios por Membresía
          </CardTitle>
          <Button onClick={handleAddBenefit} variant="outline" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Agregar Beneficio
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {benefits.map((benefit) => (
            <div key={benefit.id} className="p-4 bg-muted/30 rounded-lg">
              {editingBenefit === benefit.id ? (
                <BenefitEditForm
                  benefit={benefit}
                  onSave={(updates) => handleSaveBenefit(benefit.id, updates)}
                  onCancel={() => setEditingBenefit(null)}
                />
              ) : (
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium">{benefit.title}</h4>
                      <Badge
                        variant={benefit.tier === "VIP" ? "default" : benefit.tier === "Premium" ? "secondary" : "outline"}
                        className={benefit.tier === "VIP" ? "bg-gradient-to-r from-yellow-500 to-amber-600" : ""}
                      >
                        {benefit.tier}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon" onClick={() => setEditingBenefit(benefit.id)}>
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive"
                      onClick={() => handleDeleteBenefit(benefit.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
          {benefits.length === 0 && (
            <p className="text-sm text-muted-foreground">Aún no hay beneficios.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

// --------- EDIT FORMS ----------
const PrizeEditForm = ({
  prize,
  onSave,
  onCancel,
}: {
  prize: PrizeRow;
  onSave: (updates: Partial<PrizeRow>) => void;
  onCancel: () => void;
}) => {
  const [name, setName] = useState(prize.name);
  const [description, setDescription] = useState(prize.description);
  const [value, setValue] = useState(prize.value);

  return (
    <div className="space-y-3">
      <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nombre del premio" />
      <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Descripción" />
      <Input value={value} onChange={(e) => setValue(e.target.value)} placeholder="Valor (S/)" />
      <div className="flex gap-2">
        <Button size="sm" onClick={() => onSave({ name, description, value })}>
          <Check className="w-4 h-4 mr-1" /> Guardar
        </Button>
        <Button size="sm" variant="ghost" onClick={onCancel}>
          <X className="w-4 h-4 mr-1" /> Cancelar
        </Button>
      </div>
    </div>
  );
};

const WinnerEditForm = ({
  winner,
  onSave,
  onCancel,
}: {
  winner: WinnerRow;
  onSave: (updates: Partial<WinnerRow>) => void;
  onCancel: () => void;
}) => {
  const [name, setName] = useState(winner.name);
  const [prize, setPrize] = useState(winner.prize);
  const [date, setDate] = useState(winner.date);

  return (
    <div className="space-y-3">
      <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nombre del ganador" />
      <Input value={prize} onChange={(e) => setPrize(e.target.value)} placeholder="Premio ganado" />
      <Input value={date} onChange={(e) => setDate(e.target.value)} placeholder="Fecha" />
      <div className="flex gap-2">
        <Button size="sm" onClick={() => onSave({ name, prize, date })}>
          <Check className="w-4 h-4 mr-1" /> Guardar
        </Button>
        <Button size="sm" variant="ghost" onClick={onCancel}>
          <X className="w-4 h-4 mr-1" /> Cancelar
        </Button>
      </div>
    </div>
  );
};

const BenefitEditForm = ({
  benefit,
  onSave,
  onCancel,
}: {
  benefit: BenefitRow;
  onSave: (updates: Partial<BenefitRow>) => void;
  onCancel: () => void;
}) => {
  const [title, setTitle] = useState(benefit.title);
  const [description, setDescription] = useState(benefit.description);
  const [tier, setTier] = useState<Tier>(benefit.tier);

  return (
    <div className="space-y-3">
      <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Título del beneficio" />
      <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Descripción" />
      <select
        value={tier}
        onChange={(e) => setTier(e.target.value as Tier)}
        className="w-full p-2 rounded-md border bg-background text-foreground"
      >
        <option value="Gratis">Gratis</option>
        <option value="Premium">Premium</option>
        <option value="VIP">VIP</option>
      </select>
      <div className="flex gap-2">
        <Button size="sm" onClick={() => onSave({ title, description, tier })}>
          <Check className="w-4 h-4 mr-1" /> Guardar
        </Button>
        <Button size="sm" variant="ghost" onClick={onCancel}>
          <X className="w-4 h-4 mr-1" /> Cancelar
        </Button>
      </div>
    </div>
  );
};
