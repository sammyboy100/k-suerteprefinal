import { Bell, Settings, Eye, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

export const AdminHeader = () => {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate("/login");
  };

  return (
    <header className="bg-card border-b sticky top-0 z-50">
      <div className="container max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* LEFT */}
        <div className="flex items-center gap-4">
          <Link to="/" className="font-space font-bold text-xl">
            K-<span className="text-gradient-primary">SUERTE</span>
          </Link>

          <Badge variant="outline" className="border-primary text-primary">
            Admin Panel
          </Badge>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">
          
          <Button variant="ghost" size="icon">
            <Bell className="w-5 h-5" />
          </Button>

          <Button variant="ghost" size="icon">
            <Settings className="w-5 h-5" />
          </Button>

          <Link to="/">
            <Button variant="ghost" size="sm">
              <Eye className="w-4 h-4 mr-2" />
              Ver sitio
            </Button>
          </Link>

          <Button
            variant="ghost"
            size="sm"
            className="text-destructive"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Salir
          </Button>

        </div>
      </div>
    </header>
  );
};
