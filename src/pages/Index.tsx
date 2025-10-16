import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Shield, Key, Lock } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center max-w-4xl px-6">
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 bg-gradient-primary rounded-lg flex items-center justify-center shadow-glow animate-scale-in">
            <Shield className="h-12 w-12 text-primary-foreground" />
          </div>
        </div>
        
        <h1 className="mb-4 text-5xl font-bold text-foreground animate-fade-in">
          Soul Service
        </h1>
        <p className="text-xl text-muted-foreground mb-8 animate-fade-in">
          Professional CRUD system for managing license keys with hardware binding
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-card p-6 rounded-lg border border-border hover:border-primary transition-all hover:shadow-glow">
            <Key className="h-8 w-8 text-primary mb-4 mx-auto" />
            <h3 className="font-semibold mb-2">License Generation</h3>
            <p className="text-sm text-muted-foreground">Create and manage unique license keys</p>
          </div>
          
          <div className="bg-card p-6 rounded-lg border border-border hover:border-primary transition-all hover:shadow-glow">
            <Lock className="h-8 w-8 text-primary mb-4 mx-auto" />
            <h3 className="font-semibold mb-2">Hardware Binding</h3>
            <p className="text-sm text-muted-foreground">Lock licenses to specific devices</p>
          </div>
          
          <div className="bg-card p-6 rounded-lg border border-border hover:border-primary transition-all hover:shadow-glow">
            <Shield className="h-8 w-8 text-primary mb-4 mx-auto" />
            <h3 className="font-semibold mb-2">Security Controls</h3>
            <p className="text-sm text-muted-foreground">Blacklist and token management</p>
          </div>
        </div>

        <Button
          onClick={() => navigate("/auth")}
          size="lg"
          className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow text-lg px-8 transition-all hover:scale-105"
        >
          Get Started
        </Button>
      </div>
    </div>
  );
};

export default Index;
