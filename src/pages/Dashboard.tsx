import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, RefreshCw } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { LicenseTable } from "@/components/license/LicenseTable";
import { LicenseDialog } from "@/components/license/LicenseDialog";
import { toast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface License {
  id: string;
  license_key: string;
  hardware_id: string | null;
  status: "active" | "inactive";
  is_blacklisted: boolean;
  token: number;
}

const Dashboard = () => {
  const [licenses, setLicenses] = useState<License[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [selectedLicense, setSelectedLicense] = useState<License | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [licenseToDelete, setLicenseToDelete] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    checkAuth();
    fetchLicenses();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate("/auth");
    }
  };

  const fetchLicenses = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("licenses")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setLicenses(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreate = () => {
    setSelectedLicense(null);
    setDialogOpen(true);
  };

  const handleEdit = (license: License) => {
    setSelectedLicense(license);
    setDialogOpen(true);
  };

  const handleView = (license: License) => {
    setSelectedLicense(license);
    setViewDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setLicenseToDelete(id);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!licenseToDelete) return;

    try {
      const { error } = await supabase
        .from("licenses")
        .delete()
        .eq("id", licenseToDelete);

      if (error) throw error;

      toast({
        title: "Success",
        description: "License deleted successfully",
      });
      fetchLicenses();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setDeleteDialogOpen(false);
      setLicenseToDelete(null);
    }
  };

  const handleSubmit = async (values: any) => {
    setIsSaving(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      if (selectedLicense) {
        const { error } = await supabase
          .from("licenses")
          .update({
            license_key: values.license_key,
            hardware_id: values.hardware_id || null,
            status: values.status,
            is_blacklisted: values.is_blacklisted,
            token: values.token,
          })
          .eq("id", selectedLicense.id);

        if (error) throw error;
        toast({
          title: "Success",
          description: "License updated successfully",
        });
      } else {
        const { error } = await supabase.from("licenses").insert({
          license_key: values.license_key,
          hardware_id: values.hardware_id || null,
          status: values.status,
          is_blacklisted: values.is_blacklisted,
          token: values.token,
          user_id: user.id,
        });

        if (error) throw error;
        toast({
          title: "Success",
          description: "License created successfully",
        });
      }

      setDialogOpen(false);
      fetchLicenses();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <AppSidebar />
        
        <div className="flex-1 flex flex-col">
          <header className="h-16 border-b border-border bg-card flex items-center px-6 gap-4">
            <SidebarTrigger />
            <h1 className="text-xl font-semibold text-card-foreground">Welcome back!</h1>
          </header>

          <main className="flex-1 p-6">
            <div className="mb-6 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-1">License Management</h2>
                <p className="text-muted-foreground">Manage your license keys and hardware bindings</p>
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={fetchLicenses}
                  variant="outline"
                  size="icon"
                  className="border-border hover:bg-secondary"
                  disabled={isLoading}
                >
                  <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
                </Button>
                <Button
                  onClick={handleCreate}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Generate License
                </Button>
              </div>
            </div>

            {licenses.length === 0 && !isLoading ? (
              <div className="text-center py-12 bg-card rounded-lg border border-border">
                <p className="text-muted-foreground mb-4">No licenses found</p>
                <Button onClick={handleCreate} className="bg-primary hover:bg-primary/90">
                  Create Your First License
                </Button>
              </div>
            ) : (
              <LicenseTable
                licenses={licenses}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onView={handleView}
              />
            )}
          </main>
        </div>
      </div>

      <LicenseDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSubmit={handleSubmit}
        license={selectedLicense}
        isLoading={isSaving}
      />

      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="bg-card">
          <DialogHeader>
            <DialogTitle>License Details</DialogTitle>
          </DialogHeader>
          {selectedLicense && (
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">License Key</p>
                <p className="font-mono font-medium">{selectedLicense.license_key}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Hardware ID</p>
                <p className="font-mono">{selectedLicense.hardware_id || "Not bound"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <p className="capitalize">{selectedLicense.status}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Blacklisted</p>
                <p>{selectedLicense.is_blacklisted ? "Yes" : "No"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Token</p>
                <p>{selectedLicense.token}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="bg-card">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the license key.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </SidebarProvider>
  );
};

export default Dashboard;
