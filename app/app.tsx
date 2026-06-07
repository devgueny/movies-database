"use client";

import { RightSidebar } from "@/components/right-sidebar/right-sidebar";
import { AppSidebar } from "@/components/sidebar/app-sidebar";
import { Button } from "@/components/ui/button";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { RightSidebarOpenProvider } from "@/context/right-sidebar-open-context";
import { auth } from "@/lib/firebase";
import { cn } from "@/lib/utils";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  Search01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useEffect, useState, type UIEvent } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { toast } from "sonner";

export default function App({ children }: { children: ReactNode }) {
  const [user, userLoading, userError] = useAuthState(auth);
  const router = useRouter();
  const pathname = usePathname();

  const isHomePage = pathname === "/";
  const isLoginPage = pathname === "/login";

  const [isScrolled, setIsScrolled] = useState(false);

  const fixedHeader = isHomePage || isLoginPage;
  const buttonBackground = isScrolled;

  const handleElementScroll = (e: UIEvent<HTMLDivElement>) => {
    const scrollTop = e.currentTarget.scrollTop;
    if (scrollTop > 30) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };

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
          <SidebarInset
            className="relative h-full overflow-scroll pt-0"
            onScroll={handleElementScroll}
          >
            <header
              className={cn(
                cn(
                  "top-0 z-10 flex h-16 shrink-0 gap-2 transition-colors duration-200",
                  isScrolled
                    ? "from-background/70 bg-linear-to-b to-transparent"
                    : "bg-transparent",
                ),
                fixedHeader ? "absolute w-full px-4" : "sticky px-8",
              )}
            >
              <div className="flex w-full items-center justify-between gap-2 px-0">
                <div className="flex items-center gap-2">
                  <div
                    className={cn(
                      "rounded-full p-1 transition-colors duration-300",
                      buttonBackground && "bg-input/80",
                    )}
                  >
                    <SidebarTrigger
                      size={"icon-sm"}
                      className={isHomePage ? "text-white" : ""}
                    />
                  </div>
                  <div
                    className={cn(
                      "rounded-full p-1 transition-colors duration-300",
                      buttonBackground && "bg-input/80",
                    )}
                  >
                    <Button
                      onClick={() => router.back()}
                      size={"icon-sm"}
                      variant="ghost"
                      className={isHomePage ? "text-white" : ""}
                    >
                      <HugeiconsIcon icon={ArrowLeftIcon} strokeWidth={2} />
                    </Button>
                    <Button
                      onClick={() => router.forward()}
                      size={"icon-sm"}
                      variant="ghost"
                      className={isHomePage ? "text-white" : ""}
                    >
                      <HugeiconsIcon icon={ArrowRightIcon} strokeWidth={2} />
                    </Button>
                  </div>
                </div>
                {/* <span
                className={cn(
                  "transform text-sm font-semibold transition-all duration-100 ease-in-out",
                  isScrolled
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none -translate-y-2 opacity-0",
                )}
              >
                Dashboard Title
              </span> */}
                <div
                  className={cn(
                    "rounded-full p-1 transition-colors duration-300",
                    buttonBackground && "bg-input/80",
                  )}
                >
                  <Button
                    size={"icon-sm"}
                    variant="ghost"
                    className={isHomePage ? "text-white" : ""}
                  >
                    <HugeiconsIcon icon={Search01Icon} strokeWidth={2} />
                  </Button>
                </div>
              </div>
            </header>
            <div className={isHomePage ? "" : "px-10"}>{children}</div>
            <Toaster />
          </SidebarInset>
          <RightSidebar />
        </RightSidebarOpenProvider>
      </SidebarProvider>
    </TooltipProvider>
  );
}
