import { Edit, Eye, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface License {
  id: string;
  license_key: string;
  hardware_id: string | null;
  status: "active" | "inactive";
  is_blacklisted: boolean;
  token: number;
}

interface LicenseTableProps {
  licenses: License[];
  onEdit: (license: License) => void;
  onDelete: (id: string) => void;
  onView: (license: License) => void;
}

export function LicenseTable({ licenses, onEdit, onDelete, onView }: LicenseTableProps) {
  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-secondary hover:bg-secondary">
            <TableHead className="text-secondary-foreground font-semibold">LICENSE KEY</TableHead>
            <TableHead className="text-secondary-foreground font-semibold">HARDWARE ID</TableHead>
            <TableHead className="text-secondary-foreground font-semibold">STATUS</TableHead>
            <TableHead className="text-secondary-foreground font-semibold">BLACKLIST</TableHead>
            <TableHead className="text-secondary-foreground font-semibold">TOKEN</TableHead>
            <TableHead className="text-secondary-foreground font-semibold text-right">ACTION</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {licenses.map((license) => (
            <TableRow
              key={license.id}
              className="hover:bg-secondary/50 transition-colors"
            >
              <TableCell className="font-mono text-sm">{license.license_key}</TableCell>
              <TableCell className="font-mono text-sm">
                {license.hardware_id || <span className="text-muted-foreground">None</span>}
              </TableCell>
              <TableCell>
                <Badge
                  variant={license.status === "active" ? "default" : "secondary"}
                  className={
                    license.status === "active"
                      ? "bg-success hover:bg-success text-success-foreground"
                      : ""
                  }
                >
                  {license.status === "active" ? "Active" : "Inactive"}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge
                  variant={license.is_blacklisted ? "destructive" : "secondary"}
                >
                  {license.is_blacklisted ? "Yes" : "Not Blacklisted"}
                </Badge>
              </TableCell>
              <TableCell className="font-semibold">{license.token}</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => onView(license)}
                    className="h-8 w-8 rounded-full bg-success hover:bg-success/80 text-success-foreground transition-all"
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => onEdit(license)}
                    className="h-8 w-8 rounded-full bg-primary hover:bg-primary/80 text-primary-foreground transition-all"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => onDelete(license.id)}
                    className="h-8 w-8 rounded-full bg-destructive hover:bg-destructive/80 text-destructive-foreground transition-all"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
