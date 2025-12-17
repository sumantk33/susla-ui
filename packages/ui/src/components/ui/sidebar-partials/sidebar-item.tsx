"use client";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import type { LucideIcon } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

interface SidebarItem {
  title: string;
  url: string;
  icon?: LucideIcon;
}

function SidebarLink({ item }: { item: SidebarItem }) {
  const { pathname } = useLocation();

  return (
    <SidebarMenuItem>
      <Link to={item.url}>
        <SidebarMenuButton
          isActive={pathname === item.url}
          tooltip={item.title}
        >
          {item.icon && <item.icon />}
          <span>{item.title}</span>
        </SidebarMenuButton>
      </Link>
    </SidebarMenuItem>
  );
}

export function SidebarItem({ items }: { items: Array<SidebarItem> }) {
  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          {items.map((item) => (
            <SidebarLink item={item} key={item.title} />
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
