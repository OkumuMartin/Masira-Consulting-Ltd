import { lazy, Suspense } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

const PrivacyPolicy = lazy(() => import("./LegalContent").then((m) => ({ default: m.PrivacyPolicy })));
const TermsOfService = lazy(() => import("./LegalContent").then((m) => ({ default: m.TermsOfService })));

export type LegalDoc = "privacy" | "terms";

const TITLES: Record<LegalDoc, string> = {
  privacy: "Privacy Policy",
  terms: "Terms of Service",
};

export function LegalDialog({ doc, onClose }: { doc: LegalDoc | null; onClose: () => void }) {
  return (
    <Dialog open={doc !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="flex max-h-[88vh] max-w-2xl flex-col gap-0 overflow-hidden rounded-3xl p-0">
        <div className="border-b px-7 py-6">
          <DialogTitle className="text-2xl font-semibold">{doc ? TITLES[doc] : ""}</DialogTitle>
          <DialogDescription className="mt-1 text-sm text-muted-foreground">Last updated 9 December 2026</DialogDescription>
        </div>
        <div className="space-y-4 overflow-y-auto px-7 py-6 text-[0.95rem] leading-relaxed text-muted-foreground">
          <Suspense fallback={<div className="h-64 animate-pulse rounded-xl bg-muted" />}>
            {doc === "privacy" && <PrivacyPolicy />}
            {doc === "terms" && <TermsOfService />}
          </Suspense>
        </div>
      </DialogContent>
    </Dialog>
  );
}
