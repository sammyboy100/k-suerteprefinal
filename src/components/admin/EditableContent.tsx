import { useState } from "react";
import { Pencil, Check, X, Plus, Trash2, Trophy, Gift, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

interface Prize {
  id: number;
  name: string;
  description: string;
  value: string;
}

interface Winner {
  id: number;
  name: string;
  prize: string;
  date: string;
}

interface Benefit {
  id: number;
  title: string;
  description: string;
  tier: "Gratis" | "Premium" | "VIP";
}

const initialPrizes: Prize[] = [
  { id: 1, name: "Entradas BLACKPINK Lima", description: "2 entradas VIP para el concierto", value: "S/2,500" },
  { id: 2, name: "Lightstick BTS Oficial", description: "Army Bomb versión 4", value: "S/180" },
  { id: 3, name: "Meet & Greet SEVENTEEN", description: "Experiencia exclusiva con el grupo", value: "S/5,000" },
];

const initialWinners: Winner[] = [
  { id: 1, name: "María García", prize: "Entradas BLACKPINK", date: "15 Ene 2026" },
  { id: 2, name: "Carlos López", prize: "Album BTS Anthology", date: "10 Ene 2026" },
  { id: 3, name: "Lucía Rodríguez", prize: "Lightstick TWICE", date: "05 Ene 2026" },
];

const initialBenefits: Benefit[] = [
  { id: 1, title: "1 Sorteo Mensual", description: "Participa en un sorteo cada mes", tier: "Gratis" },
  { id: 2, title: "Descuentos 15%", description: "En toda la tienda K-Suerte", tier: "Premium" },
  { id: 3, title: "Acceso Prioritario", description: "Pre-venta de entradas exclusivas", tier: "VIP" },
];

export const EditableContent = () => {
  const [prizes, setPrizes] = useState<Prize[]>(initialPrizes);
  const [winners, setWinners] = useState<Winner[]>(initialWinners);
  const [benefits, setBenefits] = useState<Benefit[]>(initialBenefits);
  
  const [editingPrize, setEditingPrize] = useState<number | null>(null);
  const [editingWinner, setEditingWinner] = useState<number | null>(null);
  const [editingBenefit, setEditingBenefit] = useState<number | null>(null);

  // Prize handlers
  const handleEditPrize = (id: number) => setEditingPrize(id);
  const handleSavePrize = (id: number, updates: Partial<Prize>) => {
    setPrizes(prizes.map(p => p.id === id ? { ...p, ...updates } : p));
    setEditingPrize(null);
    toast.success("Premio actualizado correctamente");
  };
  const handleDeletePrize = (id: number) => {
    setPrizes(prizes.filter(p => p.id !== id));
    toast.success("Premio eliminado");
  };
  const handleAddPrize = () => {
    const newPrize: Prize = {
      id: Date.now(),
      name: "Nuevo Premio",
      description: "Descripción del premio",
      value: "S/0"
    };
    setPrizes([...prizes, newPrize]);
    setEditingPrize(newPrize.id);
  };

  // Winner handlers
  const handleEditWinner = (id: number) => setEditingWinner(id);
  const handleSaveWinner = (id: number, updates: Partial<Winner>) => {
    setWinners(winners.map(w => w.id === id ? { ...w, ...updates } : w));
    setEditingWinner(null);
    toast.success("Ganador actualizado correctamente");
  };
  const handleDeleteWinner = (id: number) => {
    setWinners(winners.filter(w => w.id !== id));
    toast.success("Ganador eliminado");
  };
  const handleAddWinner = () => {
    const newWinner: Winner = {
      id: Date.now(),
      name: "Nuevo Ganador",
      prize: "Premio",
      date: new Date().toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' })
    };
    setWinners([...winners, newWinner]);
    setEditingWinner(newWinner.id);
  };

  // Benefit handlers
  const handleEditBenefit = (id: number) => setEditingBenefit(id);
  const handleSaveBenefit = (id: number, updates: Partial<Benefit>) => {
    setBenefits(benefits.map(b => b.id === id ? { ...b, ...updates } : b));
    setEditingBenefit(null);
    toast.success("Beneficio actualizado correctamente");
  };
  const handleDeleteBenefit = (id: number) => {
    setBenefits(benefits.filter(b => b.id !== id));
    toast.success("Beneficio eliminado");
  };
  const handleAddBenefit = () => {
    const newBenefit: Benefit = {
      id: Date.now(),
      title: "Nuevo Beneficio",
      description: "Descripción del beneficio",
      tier: "Gratis"
    };
    setBenefits([...benefits, newBenefit]);
    setEditingBenefit(newBenefit.id);
  };

  return (
    <div className="grid gap-6">
      {/* Prizes Section */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-primary" />
            Premios Activos
          </CardTitle>
          <Button onClick={handleAddPrize} variant="outline" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Agregar Premio
          </Button>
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
                    <Button variant="ghost" size="icon" onClick={() => handleEditPrize(prize.id)}>
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDeletePrize(prize.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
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
                      {winner.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-medium">{winner.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        Ganó: {winner.prize} • {winner.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon" onClick={() => handleEditWinner(winner.id)}>
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDeleteWinner(winner.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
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
                    <Button variant="ghost" size="icon" onClick={() => handleEditBenefit(benefit.id)}>
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDeleteBenefit(benefit.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

// Edit Forms
const PrizeEditForm = ({ prize, onSave, onCancel }: { prize: Prize; onSave: (updates: Partial<Prize>) => void; onCancel: () => void }) => {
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

const WinnerEditForm = ({ winner, onSave, onCancel }: { winner: Winner; onSave: (updates: Partial<Winner>) => void; onCancel: () => void }) => {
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

const BenefitEditForm = ({ benefit, onSave, onCancel }: { benefit: Benefit; onSave: (updates: Partial<Benefit>) => void; onCancel: () => void }) => {
  const [title, setTitle] = useState(benefit.title);
  const [description, setDescription] = useState(benefit.description);
  const [tier, setTier] = useState<Benefit["tier"]>(benefit.tier);

  return (
    <div className="space-y-3">
      <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Título del beneficio" />
      <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Descripción" />
      <select 
        value={tier} 
        onChange={(e) => setTier(e.target.value as Benefit["tier"])}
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
