"use client";

import { useState } from "react";
import { SidebarGroup, SidebarMenu } from "../ui/sidebar";

export function NavMain() {
  const [open, setOpen] = useState(false);
  return (
    <SidebarGroup className="mt-4">
      <SidebarMenu></SidebarMenu>
    </SidebarGroup>
  );
}
