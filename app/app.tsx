"use client";

import { AppSidebar } from "@/components/sidebar/app-sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { auth } from "@/lib/firebase";
import { ReactNode, useEffect } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { toast } from "sonner";

export default function App({ children }: { children: ReactNode }) {
  const [user, userLoading, userError] = useAuthState(auth);

  useEffect(() => {
    if (userError) {
      toast.error(userError.message);
    }
  }, [userError]);

  return (
    <TooltipProvider>
      <SidebarProvider>
        <AppSidebar user={user} userLoading={userLoading} />
        <SidebarInset className="relative overflow-hidden">
          <header className="flex h-16 shrink-0 gap-2">
            <div className="flex items-center gap-2 px-4">
              <SidebarTrigger className="-ml-1" />
            </div>
          </header>
          <main className="overflow-scroll px-10">{children}</main>
          <Toaster />
          <footer className="h-16"></footer>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
