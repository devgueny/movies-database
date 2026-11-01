"use client";

import { useState } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "@/lib/firebase";
import { exportAsJSON, exportObsidianVault } from "@/lib/export";
import { Button } from "@/components/ui/button";

export function ExportButtons() {
  const [user] = useAuthState(auth);
  const [busy, setBusy] = useState<"json" | "obsidian" | null>(null);

  if (!user) return null;

  return (
    <div className="flex gap-2">
      <Button
        variant="outline"
        disabled={!!busy}
        onClick={async () => {
          setBusy("json");
          await exportAsJSON(user.uid).finally(() => setBusy(null));
        }}
      >
        {busy === "json" ? "Exporting…" : "Download JSON"}
      </Button>
      <Button
        variant="outline"
        disabled={!!busy}
        onClick={async () => {
          setBusy("obsidian");
          await exportObsidianVault(user.uid).finally(() => setBusy(null));
        }}
      >
        {busy === "obsidian" ? "Building vault…" : "Export to Obsidian"}
      </Button>
    </div>
  );
}
