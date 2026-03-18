import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertTriangle,
  ArrowLeft,
  Loader2,
  LogIn,
  LogOut,
  MessageSquare,
  Printer,
  RefreshCw,
  Shield,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import type { Inquiry } from "../backend";
import { Status, UserRole } from "../backend";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAddQuote,
  useAssignRole,
  useDeleteInquiry,
  useDeleteQuote,
  useGetAllInquiries,
  useGetQuotes,
  useIsAdmin,
  useUpdateInquiryNotes,
  useUpdateInquiryStatus,
} from "../hooks/useQueries";

interface AdminPageProps {
  onPrintCertificate: (inquiry: Inquiry) => void;
  onBackToHome: () => void;
}

const statusLabels: Record<Status, string> = {
  [Status.new_]: "Nieuw",
  [Status.processing]: "In behandeling",
  [Status.invoice_sent]: "Factuur verstuurd",
  [Status.certificate_sent]: "Certificaat verstuurd",
};

const statusColors: Record<Status, string> = {
  [Status.new_]: "bg-blue-100 text-blue-800 border-blue-200",
  [Status.processing]: "bg-yellow-100 text-yellow-800 border-yellow-200",
  [Status.invoice_sent]: "bg-orange-100 text-orange-800 border-orange-200",
  [Status.certificate_sent]: "bg-green-100 text-green-800 border-green-200",
};

const packageLabels: Record<string, string> = {
  bronze: "Brons — €800",
  silver: "Zilver — €1.600",
  gold: "Goud — €4.000",
};

function formatDate(ts: bigint): string {
  return new Date(Number(ts / 1_000_000n)).toLocaleDateString("nl-BE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function InquiryRow({
  inquiry,
  index,
  onPrint,
}: {
  inquiry: Inquiry;
  index: number;
  onPrint: () => void;
}) {
  const [notes, setNotes] = useState(inquiry.notes);
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  const updateStatus = useUpdateInquiryStatus();
  const updateNotes = useUpdateInquiryNotes();
  const deleteInquiry = useDeleteInquiry();

  return (
    <TableRow data-ocid={`admin.inquiry.row.${index}`}>
      <TableCell className="font-mono text-xs text-muted-foreground">
        #{index}
      </TableCell>
      <TableCell className="text-sm whitespace-nowrap">
        {formatDate(inquiry.createdAt)}
      </TableCell>
      <TableCell className="font-medium text-sm">{inquiry.name}</TableCell>
      <TableCell className="text-sm">{inquiry.company ?? "—"}</TableCell>
      <TableCell className="text-sm font-mono text-xs">
        {inquiry.btw ?? "—"}
      </TableCell>
      <TableCell className="text-sm">
        <a
          href={`mailto:${inquiry.email}`}
          className="text-primary hover:underline"
        >
          {inquiry.email}
        </a>
      </TableCell>
      <TableCell className="text-sm">{inquiry.phone ?? "—"}</TableCell>
      <TableCell className="text-sm">
        <span className="font-semibold">
          {packageLabels[inquiry.package] ?? inquiry.package}
        </span>
      </TableCell>
      <TableCell>
        <Select
          value={inquiry.status}
          onValueChange={(v) =>
            updateStatus.mutate({ id: inquiry.id, status: v as Status })
          }
        >
          <SelectTrigger
            data-ocid={`admin.status.select.${index}`}
            className="w-40 h-8 text-xs"
          >
            <SelectValue>
              <span
                className={`inline-flex px-2 py-0.5 rounded-full text-xs font-semibold border ${
                  statusColors[inquiry.status]
                }`}
              >
                {statusLabels[inquiry.status] ?? inquiry.status}
              </span>
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            {Object.values(Status).map((s) => (
              <SelectItem key={s} value={s}>
                <span
                  className={`inline-flex px-2 py-0.5 rounded-full text-xs font-semibold border ${
                    statusColors[s]
                  }`}
                >
                  {statusLabels[s]}
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </TableCell>
      <TableCell className="min-w-[200px]">
        <div className="flex gap-2">
          <Textarea
            data-ocid={`admin.notes.input.${index}`}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="text-xs min-h-[60px] resize-none"
            placeholder="Notities..."
          />
          <Button
            size="sm"
            data-ocid={`admin.save_notes_button.${index}`}
            disabled={updateNotes.isPending}
            onClick={() => updateNotes.mutate({ id: inquiry.id, notes })}
            className="bg-primary text-white hover:bg-forest-mid px-2 py-1 h-auto self-start"
          >
            {updateNotes.isPending ? (
              <Loader2 className="h-3 w-3 animate-spin" />
            ) : (
              "OK"
            )}
          </Button>
        </div>
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-1">
          <Button
            size="sm"
            data-ocid={`admin.print_button.${index}`}
            onClick={onPrint}
            variant="outline"
            className="border-gold text-gold-dark hover:bg-gold/10 px-2 py-1 h-7 text-xs"
          >
            <Printer className="h-3 w-3 mr-1" />
            Cert.
          </Button>
          {deleteConfirm ? (
            <div className="flex gap-1">
              <Button
                size="sm"
                data-ocid={`admin.delete_button.${index}`}
                disabled={deleteInquiry.isPending}
                onClick={() => deleteInquiry.mutate(inquiry.id)}
                className="bg-destructive text-white hover:bg-destructive/90 px-2 py-1 h-7 text-xs"
              >
                {deleteInquiry.isPending ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  "Ja"
                )}
              </Button>
              <Button
                size="sm"
                data-ocid={`admin.cancel_button.${index}`}
                variant="ghost"
                onClick={() => setDeleteConfirm(false)}
                className="px-2 py-1 h-7 text-xs"
              >
                Nee
              </Button>
            </div>
          ) : (
            <Button
              size="sm"
              data-ocid={`admin.delete_button.${index}`}
              variant="ghost"
              onClick={() => setDeleteConfirm(true)}
              className="text-destructive hover:bg-destructive/10 px-2 py-1 h-7"
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          )}
        </div>
      </TableCell>
    </TableRow>
  );
}

function QuotesTab() {
  const { data: quotes, isLoading, refetch } = useGetQuotes();
  const addQuote = useAddQuote();
  const deleteQuote = useDeleteQuote();
  const [newText, setNewText] = useState("");
  const [newAuthor, setNewAuthor] = useState("");
  const [deleteConfirmId, setDeleteConfirmId] = useState<bigint | null>(null);

  const handleAdd = () => {
    if (!newText.trim() || !newAuthor.trim()) return;
    addQuote.mutate(
      { text: newText.trim(), author: newAuthor.trim() },
      {
        onSuccess: () => {
          setNewText("");
          setNewAuthor("");
          refetch();
        },
      },
    );
  };

  return (
    <div className="space-y-8">
      {/* Add new quote */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <MessageSquare className="h-4 w-4 text-primary" />
          Nieuwe Quote Toevoegen
        </h3>
        <div className="grid gap-4">
          <div>
            <Label
              htmlFor="quote-text"
              className="text-sm font-medium text-gray-700 mb-1 block"
            >
              Tekst
            </Label>
            <Textarea
              id="quote-text"
              data-ocid="admin.quotes.textarea"
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              placeholder="Quote tekst..."
              className="min-h-[80px] resize-none"
            />
          </div>
          <div>
            <Label
              htmlFor="quote-author"
              className="text-sm font-medium text-gray-700 mb-1 block"
            >
              Auteur
            </Label>
            <Input
              id="quote-author"
              data-ocid="admin.quotes.input"
              value={newAuthor}
              onChange={(e) => setNewAuthor(e.target.value)}
              placeholder="Naam auteur..."
            />
          </div>
          <Button
            data-ocid="admin.quotes.submit_button"
            onClick={handleAdd}
            disabled={
              addQuote.isPending || !newText.trim() || !newAuthor.trim()
            }
            className="bg-primary text-white hover:bg-forest-mid w-fit gap-2"
          >
            {addQuote.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : null}
            Quote Toevoegen
          </Button>
        </div>
      </div>

      {/* Existing quotes */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-800">
            Bestaande Quotes
            {quotes && (
              <span className="ml-2 text-sm font-normal text-gray-500">
                ({quotes.length} totaal)
              </span>
            )}
          </h3>
          <Button
            variant="outline"
            data-ocid="admin.quotes.secondary_button"
            onClick={() => refetch()}
            className="gap-2"
            size="sm"
          >
            <RefreshCw className="h-3 w-3" />
            Vernieuwen
          </Button>
        </div>

        {isLoading ? (
          <div
            data-ocid="admin.quotes.loading_state"
            className="flex items-center justify-center py-10"
          >
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        ) : !quotes || quotes.length === 0 ? (
          <div
            data-ocid="admin.quotes.empty_state"
            className="text-center py-10 text-gray-400"
          >
            <p>Nog geen quotes. Voeg er een toe hierboven.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {quotes.map((quote, i) => (
              <div
                key={String(quote.id)}
                data-ocid={`admin.quotes.item.${i + 1}`}
                className="bg-white rounded-xl border border-gray-200 p-5 flex gap-4 items-start"
              >
                <div className="flex-1">
                  <p className="text-gray-700 leading-relaxed mb-2 italic">
                    "{quote.text}"
                  </p>
                  <p className="text-sm font-semibold text-primary">
                    — {quote.author}
                  </p>
                </div>
                <div>
                  {deleteConfirmId === quote.id ? (
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        data-ocid={`admin.quotes.delete_button.${i + 1}`}
                        disabled={deleteQuote.isPending}
                        onClick={() =>
                          deleteQuote.mutate(quote.id, {
                            onSuccess: () => {
                              setDeleteConfirmId(null);
                              refetch();
                            },
                          })
                        }
                        className="bg-destructive text-white hover:bg-destructive/90 px-2 py-1 h-7 text-xs"
                      >
                        {deleteQuote.isPending ? (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                          "Ja"
                        )}
                      </Button>
                      <Button
                        size="sm"
                        data-ocid={`admin.quotes.cancel_button.${i + 1}`}
                        variant="ghost"
                        onClick={() => setDeleteConfirmId(null)}
                        className="px-2 py-1 h-7 text-xs"
                      >
                        Nee
                      </Button>
                    </div>
                  ) : (
                    <Button
                      size="sm"
                      data-ocid={`admin.quotes.delete_button.${i + 1}`}
                      variant="ghost"
                      onClick={() => setDeleteConfirmId(quote.id)}
                      className="text-destructive hover:bg-destructive/10 px-2 py-1 h-7"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function AdminPage({
  onPrintCertificate,
  onBackToHome,
}: AdminPageProps) {
  const { identity, login, clear, isLoggingIn, isInitializing } =
    useInternetIdentity();
  const isLoggedIn = !!identity;

  const {
    data: isAdmin,
    isLoading: adminLoading,
    refetch: refetchAdmin,
  } = useIsAdmin();
  const {
    data: inquiries,
    isLoading: inquiriesLoading,
    refetch: refetchInquiries,
  } = useGetAllInquiries();
  const assignRole = useAssignRole();

  const handleMakeAdmin = () => {
    if (!identity) return;
    assignRole.mutate(
      { user: identity.getPrincipal(), role: UserRole.admin },
      { onSuccess: () => refetchAdmin() },
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-forest-dark border-b border-white/10 px-4 py-3">
        <div className="max-w-screen-xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              data-ocid="admin.link"
              onClick={onBackToHome}
              className="text-white/60 hover:text-white gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Terug
            </Button>
            <div className="h-6 w-px bg-white/20" />
            <span className="font-bold text-white text-lg tracking-wide">
              Parckfarm VZW
            </span>
            <span className="text-white font-semibold text-sm hidden sm:block">
              Admin Dashboard
            </span>
          </div>
          <div className="flex items-center gap-3">
            {isLoggedIn && (
              <span className="text-white/50 text-xs hidden sm:block">
                {identity.getPrincipal().toString().substring(0, 16)}…
              </span>
            )}
            {isLoggedIn ? (
              <Button
                size="sm"
                data-ocid="admin.button"
                onClick={clear}
                variant="ghost"
                className="text-white/60 hover:text-white gap-2"
              >
                <LogOut className="h-4 w-4" />
                Uitloggen
              </Button>
            ) : (
              <Button
                size="sm"
                data-ocid="admin.button"
                onClick={login}
                disabled={isLoggingIn || isInitializing}
                className="bg-primary text-white hover:bg-forest-mid gap-2"
              >
                {isLoggingIn || isInitializing ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <LogIn className="h-4 w-4" />
                )}
                Inloggen als Admin
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-screen-xl mx-auto px-4 py-8">
        {!isLoggedIn ? (
          /* Login wall */
          <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Admin Toegang Vereist
              </h2>
              <p className="text-gray-500">
                Log in om de aanvragen te beheren.
              </p>
            </div>
            <Button
              data-ocid="admin.primary_button"
              onClick={login}
              disabled={isLoggingIn || isInitializing}
              className="bg-primary text-white hover:bg-forest-mid gap-2 rounded-full px-8"
            >
              {isLoggingIn || isInitializing ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <LogIn className="h-5 w-5" />
              )}
              Inloggen als Admin
            </Button>
          </div>
        ) : adminLoading ? (
          <div
            data-ocid="admin.loading_state"
            className="flex items-center justify-center py-20"
          >
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : !isAdmin ? (
          /* Not admin */
          <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
            <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center">
              <AlertTriangle className="h-8 w-8 text-orange-500" />
            </div>
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Geen toegang
              </h2>
              <p className="text-gray-500 mb-4">
                Uw account heeft geen admin-rechten.
              </p>
            </div>
            <Button
              data-ocid="admin.primary_button"
              onClick={handleMakeAdmin}
              disabled={assignRole.isPending}
              className="bg-primary text-white hover:bg-forest-mid gap-2 rounded-full px-8"
            >
              {assignRole.isPending ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Shield className="h-5 w-5" />
              )}
              Maak mijzelf admin
            </Button>
          </div>
        ) : (
          /* Admin dashboard with tabs */
          <Tabs defaultValue="aanvragen" data-ocid="admin.tab">
            <TabsList className="mb-6">
              <TabsTrigger value="aanvragen" data-ocid="admin.tab">
                Aanvragen
                {inquiries && inquiries.length > 0 && (
                  <span className="ml-2 bg-primary text-white text-xs rounded-full px-2 py-0.5">
                    {inquiries.length}
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger value="quotes" data-ocid="admin.tab">
                Quotes Beheren
              </TabsTrigger>
            </TabsList>

            <TabsContent value="aanvragen">
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-gray-800">
                  Aanvragen
                  {inquiries && (
                    <span className="ml-2 text-sm font-normal text-gray-500">
                      ({inquiries.length} totaal)
                    </span>
                  )}
                </h1>
                <Button
                  variant="outline"
                  data-ocid="admin.secondary_button"
                  onClick={() => refetchInquiries()}
                  className="gap-2"
                >
                  <RefreshCw className="h-4 w-4" />
                  Vernieuwen
                </Button>
              </div>

              {inquiriesLoading ? (
                <div
                  data-ocid="admin.loading_state"
                  className="flex items-center justify-center py-20"
                >
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : !inquiries || inquiries.length === 0 ? (
                <div
                  data-ocid="admin.empty_state"
                  className="flex flex-col items-center justify-center py-20 gap-4 text-gray-400"
                >
                  <p className="text-lg">Geen aanvragen gevonden.</p>
                  <p className="text-sm">
                    Aanvragen verschijnen hier zodra bedrijven het formulier
                    invullen.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
                  <Table data-ocid="admin.table">
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead className="w-10">#</TableHead>
                        <TableHead>Datum</TableHead>
                        <TableHead>Contactpersoon</TableHead>
                        <TableHead>Bedrijf</TableHead>
                        <TableHead>BTW</TableHead>
                        <TableHead>E-mail</TableHead>
                        <TableHead>Telefoon</TableHead>
                        <TableHead>Pakket</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="min-w-[220px]">
                          Notities
                        </TableHead>
                        <TableHead>Acties</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {inquiries.map((inquiry, i) => (
                        <InquiryRow
                          key={String(inquiry.id)}
                          inquiry={inquiry}
                          index={i + 1}
                          onPrint={() => onPrintCertificate(inquiry)}
                        />
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </TabsContent>

            <TabsContent value="quotes">
              <QuotesTab />
            </TabsContent>
          </Tabs>
        )}
      </main>
    </div>
  );
}
