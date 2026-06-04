"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  SidebarContent,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../ui/sidebar";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  Home02Icon,
  Search01Icon,
  StarsIcon,
} from "@hugeicons/core-free-icons";

export function NavMain() {
  const pathname = usePathname();

  const items = [
    {
      href: "/",
      label: "Home",
      icon: Home02Icon,
    },
    {
      href: "/discover",
      label: "Discover",
      icon: StarsIcon,
    },
    {
      href: "/search",
      label: "Search",
      icon: Search01Icon,
    },
  ];

  return (
    <SidebarContent>
      <SidebarGroup className="mt-4">
        <SidebarMenu>
          {items.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  className={
                    active
                      ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground transition-colors duration-200 ease-linear"
                      : ""
                  }
                >
                  <Link href={item.href}>
                    <HugeiconsIcon icon={item.icon} />
                    {item.label}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroup>
    </SidebarContent>
  );
}
