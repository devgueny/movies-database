"use client";

import { useState } from "react";
import {
  SidebarContent,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../ui/sidebar";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Home02Icon,
  Search01Icon,
  StarsIcon,
} from "@hugeicons/core-free-icons";

export function NavMain() {
  const [open, setOpen] = useState(false);
  return (
    <SidebarContent>
      <SidebarGroup className="mt-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="bg-primary text-primary-foreground"
            >
              <Link href={"/"}>
                <HugeiconsIcon icon={Home02Icon} />
                Home
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton asChild className="">
              <Link href={"/discover"}>
                <HugeiconsIcon icon={StarsIcon} />
                Discover
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton asChild className="">
              <Link href={"/search"}>
                <HugeiconsIcon icon={Search01Icon} />
                Search
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </SidebarContent>
  );
}
