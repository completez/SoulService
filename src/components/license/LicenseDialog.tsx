import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { LicenseForm } from "./LicenseForm";

interface License {
  id: string;
  license_key: string;
  hardware_id: string | null;
  status: "active" | "inactive";
  is_blacklisted: boolean;
  token: number;
}

interface LicenseDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: any) => void;
  license?: License | null;
  isLoading?: boolean;
}

export function LicenseDialog({
  open,
  onOpenChange,
  onSubmit,
  license,
  isLoading,
}: LicenseDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card">
        <DialogHeader>
          <DialogTitle>{license ? "Edit License" : "Create License"}</DialogTitle>
        </DialogHeader>
        <LicenseForm
          onSubmit={onSubmit}
          defaultValues={license || undefined}
          isLoading={isLoading}
        />
      </DialogContent>
    </Dialog>
  );
}
