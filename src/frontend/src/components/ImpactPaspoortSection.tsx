import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { useLang } from "../context/LanguageContext";

const rows = [
  { fieldKey: "paspoort.row1.field", valueKey: "paspoort.row1.value" },
  { fieldKey: "paspoort.row2.field", valueKey: "paspoort.row2.value" },
  { fieldKey: "paspoort.row3.field", valueKey: "paspoort.row3.value" },
  { fieldKey: "paspoort.row4.field", valueKey: "paspoort.row4.value" },
  { fieldKey: "paspoort.row5.field", valueKey: "paspoort.row5.value" },
];

export default function ImpactPaspoortSection() {
  const { t } = useLang();

  return (
    <section className="py-24 bg-cream-dark relative overflow-hidden">
      <div className="absolute top-0 left-0 w-72 h-72 bg-primary/5 blob-shape blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-10 bg-primary" />
            <span className="text-primary text-sm font-bold uppercase tracking-widest">
              Blockchain
            </span>
            <div className="h-px w-10 bg-primary" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t("paspoort.title")}
          </h2>
          <p className="text-primary font-semibold text-lg mb-4">
            {t("paspoort.subtitle")}
          </p>
          <p className="text-muted-foreground">{t("paspoort.body")}</p>
        </motion.div>

        {/* Official document card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          {/* Parchment-style container */}
          <div
            className="rounded-3xl border-2 border-primary/20 shadow-nature-lg overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, #faf7f0 0%, #f5f0e8 50%, #faf7f0 100%)",
            }}
          >
            {/* Header with VERIFIED badge */}
            <div className="bg-forest-dark px-8 py-5 flex items-center justify-between">
              <div>
                <p className="text-white font-display font-bold text-lg">
                  Parckfarm VZW
                </p>
                <p className="text-white/60 text-sm">
                  Impact Passport — Blockchain Verified
                </p>
              </div>
              <div className="flex items-center gap-2 bg-primary/20 border border-primary/40 rounded-full px-4 py-2">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <span className="text-primary text-xs font-bold uppercase tracking-wider">
                  Verified
                </span>
              </div>
            </div>

            {/* Table */}
            <div className="p-6">
              <Table>
                <TableHeader>
                  <TableRow className="border-primary/20">
                    <TableHead className="font-bold text-forest-dark w-2/5">
                      {t("paspoort.col.field")}
                    </TableHead>
                    <TableHead className="font-bold text-forest-dark">
                      {t("paspoort.col.value")}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((row, i) => (
                    <TableRow
                      key={row.fieldKey}
                      data-ocid={`paspoort.row.${i + 1}`}
                      className="border-primary/10"
                    >
                      <TableCell className="font-semibold text-forest-dark text-sm py-4">
                        {t(row.fieldKey)}
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm py-4">
                        {t(row.valueKey)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Footer seal */}
            <div className="px-6 pb-6">
              <div className="border-t border-primary/20 pt-4 flex items-center justify-between">
                <p className="text-xs text-muted-foreground italic">
                  Recorded on the Internet Computer Protocol blockchain —
                  immutable & verifiable
                </p>
                <div className="w-12 h-12 rounded-full border-2 border-primary/30 flex items-center justify-center">
                  <span className="text-primary text-xs font-bold">PF</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
