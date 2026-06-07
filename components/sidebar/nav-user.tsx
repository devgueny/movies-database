"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { auth } from "@/lib/firebase";
import {
  ChevronRightIcon,
  Logout05Icon,
  UserCircleIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { User } from "firebase/auth";
import Link from "next/link";
import { useEffect } from "react";
import { useSignOut } from "react-firebase-hooks/auth";
import { toast } from "sonner";

export function NavUser({ user }: { user: User | null | undefined }) {
  const { isMobile } = useSidebar();
  const [signOut, , signOutError] = useSignOut(auth);

  const displayName = user?.displayName;

  useEffect(() => {
    if (signOutError) {
      toast.error(signOutError.message);
    }
  }, [signOutError]);

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          {user ? (
            <>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src={user?.photoURL ?? undefined}
                      alt={displayName ?? undefined}
                    />
                    <AvatarFallback className="">
                      {displayName?.charAt(0) ?? (
                        <HugeiconsIcon icon={UserCircleIcon} />
                      )}
                    </AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">
                      {displayName ? displayName : "Sign In"}
                    </span>
                    <span className="truncate text-xs">{user?.email}</span>
                  </div>
                  {user && (
                    <HugeiconsIcon
                      icon={ChevronRightIcon}
                      className="ml-auto size-4"
                    />
                  )}
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-(--radix-dropdown-menu-trigger-width) min-w-56"
                side={isMobile ? "bottom" : "right"}
                align="end"
                sideOffset={4}
              >
                <DropdownMenuLabel className="p-0 font-normal">
                  <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                    <Avatar className="h-8 w-8 rounded-lg">
                      <AvatarImage
                        src={user?.photoURL ?? undefined}
                        alt={displayName ?? undefined}
                      />
                      <AvatarFallback className="">CN</AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate font-medium">
                        {displayName}
                      </span>
                      <span className="truncate text-xs">{user?.email}</span>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={async () => {
                    const success = await signOut();
                    if (success) {
                      toast.success("Signed out successfully!");
                    }
                  }}
                >
                  <HugeiconsIcon icon={Logout05Icon} />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </>
          ) : (
            <SidebarMenuButton
              asChild
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Link href={"/login"}>
                <Avatar className="h-8 w-8">
                  <AvatarFallback>
                    <HugeiconsIcon icon={UserCircleIcon} />
                  </AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">Sign In</span>
                </div>
                {user && (
                  <HugeiconsIcon
                    icon={ChevronRightIcon}
                    className="ml-auto size-4"
                  />
                )}
              </Link>
            </SidebarMenuButton>
          )}
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
