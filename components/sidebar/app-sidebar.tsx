"use client";

import { NavMain } from "@/components/sidebar/nav-main";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { User } from "firebase/auth";
import { NavUser } from "./nav-user";

export function AppSidebar({
  user,
  userLoading,
}: {
  user: User | null | undefined;
  userLoading: boolean;
}) {
  return (
    <Sidebar variant="inset">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex items-center gap-3 px-2">
              <span className="h-6 w-6 rounded-full bg-gray-300"></span>
              <div className="grid text-left text-sm leading-tight">
                <span className="truncate font-medium">Movies</span>
                <span className="truncate text-xs">Track movies and shows</span>
              </div>
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain />
      </SidebarContent>
      <SidebarFooter>{!userLoading && <NavUser user={user} />}</SidebarFooter>
    </Sidebar>
  );
}
