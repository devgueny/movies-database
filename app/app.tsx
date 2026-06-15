"use client";

import { RightSidebar } from "@/components/sidebar/right-sidebar/right-sidebar";
import { AppSidebar } from "@/components/sidebar/app-sidebar";
import { SidebarMainContent } from "@/components/sidebar/sidebar-main-content";
import { SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { RightSidebarOpenProvider } from "@/context/right-sidebar-open-context";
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
      <SidebarProvider className="h-screen overflow-clip">
        <RightSidebarOpenProvider>
          <AppSidebar user={user} userLoading={userLoading} />
          <SidebarMainContent>{children}</SidebarMainContent>
          <RightSidebar />
        </RightSidebarOpenProvider>
      </SidebarProvider>
    </TooltipProvider>
  );
}
