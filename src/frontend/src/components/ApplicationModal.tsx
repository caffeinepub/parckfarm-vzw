import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AlertCircle, CheckCircle, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Package } from "../backend";
import { useLang } from "../context/LanguageContext";
import { useSubmitInquiry } from "../hooks/useQueries";

interface ApplicationModalProps {
  open: boolean;
  onClose: () => void;
  preselectedPackage: Package | null;
}

export default function ApplicationModal({
  open,
  onClose,
  preselectedPackage,
}: ApplicationModalProps) {
  const { t } = useLang();
  const { mutate, isPending, isSuccess, isError, reset } = useSubmitInquiry();

  const [form, setForm] = useState({
    name: "",
    company: "",
    btw: "",
    email: "",
    phone: "",
    pkg: preselectedPackage ?? Package.silver,
  });

  useEffect(() => {
    if (preselectedPackage) {
      setForm((prev) => ({ ...prev, pkg: preselectedPackage }));
    }
  }, [preselectedPackage]);

  useEffect(() => {
    if (!open) {
      reset();
      setForm({
        name: "",
        company: "",
        btw: "",
        email: "",
        phone: "",
        pkg: preselectedPackage ?? Package.silver,
      });
    }
  }, [open, preselectedPackage, reset]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate({
      name: form.name,
      company: form.company,
      email: form.email,
      phone: form.phone,
      btw: form.btw,
      pkg: form.pkg,
    });
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        data-ocid="form.modal"
        className="max-w-lg bg-card border-border rounded-3xl p-8 max-h-[90vh] overflow-y-auto"
      >
        <DialogHeader className="mb-4">
          <DialogTitle className="font-display text-2xl font-bold text-foreground">
            {t("form.title")}
          </DialogTitle>
        </DialogHeader>

        {isSuccess ? (
          <div
            data-ocid="form.success_state"
            className="flex flex-col items-center justify-center text-center py-10 gap-4"
          >
            <CheckCircle className="h-16 w-16 text-primary" />
            <p className="text-lg font-semibold text-foreground">
              {t("form.success")}
            </p>
            <Button
              onClick={onClose}
              className="mt-2 rounded-full bg-primary text-white hover:bg-forest-mid"
            >
              Sluiten / Fermer
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Contactpersoon */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="modal-name" className="text-sm font-semibold">
                {t("form.contact")} *
              </Label>
              <Input
                id="modal-name"
                data-ocid="form.name.input"
                required
                value={form.name}
                onChange={(e) =>
                  setForm((p) => ({ ...p, name: e.target.value }))
                }
                className="rounded-xl border-border focus:border-primary"
                placeholder="Jan Janssen"
              />
            </div>

            {/* Bedrijfsnaam */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="modal-company" className="text-sm font-semibold">
                {t("contact.company")} *
              </Label>
              <Input
                id="modal-company"
                data-ocid="form.company.input"
                required
                value={form.company}
                onChange={(e) =>
                  setForm((p) => ({ ...p, company: e.target.value }))
                }
                className="rounded-xl border-border focus:border-primary"
                placeholder="ACME NV"
              />
            </div>

            {/* BTW */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="modal-btw" className="text-sm font-semibold">
                {t("form.btw")}
              </Label>
              <Input
                id="modal-btw"
                data-ocid="form.btw.input"
                value={form.btw}
                onChange={(e) =>
                  setForm((p) => ({ ...p, btw: e.target.value }))
                }
                className="rounded-xl border-border focus:border-primary"
                placeholder={t("form.btw.placeholder")}
              />
            </div>

            {/* E-mail */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="modal-email" className="text-sm font-semibold">
                {t("contact.email")} *
              </Label>
              <Input
                id="modal-email"
                type="email"
                data-ocid="form.email.input"
                required
                value={form.email}
                onChange={(e) =>
                  setForm((p) => ({ ...p, email: e.target.value }))
                }
                className="rounded-xl border-border focus:border-primary"
                placeholder="jan@bedrijf.be"
              />
            </div>

            {/* Telefoon */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="modal-phone" className="text-sm font-semibold">
                {t("contact.phone")}
              </Label>
              <Input
                id="modal-phone"
                type="tel"
                data-ocid="form.phone.input"
                value={form.phone}
                onChange={(e) =>
                  setForm((p) => ({ ...p, phone: e.target.value }))
                }
                className="rounded-xl border-border focus:border-primary"
                placeholder="+32 ..."
              />
            </div>

            {/* Pakket */}
            <div className="flex flex-col gap-1.5">
              <Label className="text-sm font-semibold">
                {t("contact.package")} *
              </Label>
              <Select
                value={form.pkg}
                onValueChange={(v) =>
                  setForm((p) => ({ ...p, pkg: v as Package }))
                }
              >
                <SelectTrigger
                  data-ocid="form.package.select"
                  className="rounded-xl"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={Package.bronze}>
                    {t("contact.package.bronze")}
                  </SelectItem>
                  <SelectItem value={Package.silver}>
                    {t("contact.package.silver")}
                  </SelectItem>
                  <SelectItem value={Package.gold}>
                    {t("contact.package.gold")}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {isError && (
              <div
                data-ocid="form.error_state"
                className="flex items-center gap-2 p-3 bg-destructive/10 border border-destructive/30 rounded-xl text-sm text-destructive"
              >
                <AlertCircle className="h-4 w-4 flex-shrink-0" />
                {t("form.error")}
              </div>
            )}

            <Button
              type="submit"
              data-ocid="form.submit_button"
              disabled={isPending}
              className="bg-primary hover:bg-forest-mid text-white rounded-full font-semibold py-3 shadow-nature hover:scale-105 transition-all duration-300"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t("form.submitting")}
                </>
              ) : (
                t("form.submit")
              )}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
