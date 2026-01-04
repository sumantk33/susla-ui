"use client";

import { ChevronRight, type LucideIcon } from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { Typography } from "../typography";
import { Link, useLocation } from "react-router-dom";

interface NavBarItem {
  title: string;
  url: string;
  icon?: LucideIcon;
}

interface NavBarContent {
  title: string;
  url: string;
  icon?: LucideIcon;
  isActive?: boolean;
  items?: NavBarItem[];
}

interface SidebarMainProps {
  items: NavBarContent[];
  title: string;
}

const isNavBarContentOpen = (url: string, pathname: string) =>
  pathname.includes(url);

function SidebarCollapsibleItem({ item }: { item: NavBarItem }) {
  const { pathname } = useLocation();

  return (
    <SidebarMenuSubItem key={item.title}>
      <Link to={item.url}>
        <SidebarMenuSubButton isActive={pathname === item.url}>
          {item.icon && <item.icon />}
          <span>{item.title}</span>
        </SidebarMenuSubButton>
      </Link>
    </SidebarMenuSubItem>
  );
}

function SidebarMainItem({ item }: { item: NavBarContent }) {
  const { pathname } = useLocation();

  if (!Array.isArray(item.items)) {
    return (
      <SidebarMenuItem key={item.title}>
        <Link to={item.url}>
          <SidebarMenuButton
            tooltip={item.title}
            isActive={pathname === item.url}
          >
            {item.icon && <item.icon />}
            <Typography.p>{item.title}</Typography.p>
          </SidebarMenuButton>
        </Link>
      </SidebarMenuItem>
    );
  }

  return (
    <Collapsible
      key={item.title}
      asChild
      defaultOpen={isNavBarContentOpen(item.url, pathname)}
      className="group/collapsible"
    >
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton tooltip={item.title}>
            {item.icon && <item.icon />}
            <Typography.p>{item.title}</Typography.p>
            <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub>
            {item.items?.map((subItem) => (
              <SidebarCollapsibleItem item={subItem} key={subItem.title} />
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
}

export function SidebarMain(props: SidebarMainProps) {
  const { items, title } = props;

  return (
    <SidebarGroup>
      <SidebarGroupLabel>{title}</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => (
          <SidebarMainItem item={item} key={item.title} />
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
