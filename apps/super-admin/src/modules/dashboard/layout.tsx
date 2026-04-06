import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Separator,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMain,
  SidebarProvider,
  SidebarRail,
  SidebarTitle,
  SidebarTrigger,
  SidebarUser,
  Sidebar,
  BreadCrumbProvider,
  Button,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
  // useBreadCrumbs,
} from "@core/ui";
import { Link, Outlet } from "react-router-dom";
import { adminSidebarConfig } from "./config";
import { ChevronDown, ExternalLink, Target } from "lucide-react";
import { PAGE_ROUTES } from "@/config/routes";

function QuickAccess() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>
          <Target />
          Quick actions
          <ChevronDown />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>Quick Actions</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <Link className="flex items-center" to={PAGE_ROUTES.ADD_ORG}>
            <ExternalLink className="mr-2" />
            Create Org
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Link className="flex items-center" to={PAGE_ROUTES.ADD_ADMIN}>
            <ExternalLink className="mr-2" />
            Create Admin
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const AdminDashboardLayout = () => {
  // const { crumbs } = useBreadCrumbs();

  return (
    <BreadCrumbProvider>
      <SidebarProvider>
        <Sidebar collapsible="icon">
          <SidebarHeader>
            <SidebarTitle title="Susla Inc" subtitle="Super Admin User" />
          </SidebarHeader>
          <SidebarContent>
            <SidebarMain
              items={adminSidebarConfig.backOffice}
              title="Back Office"
            />
          </SidebarContent>
          <SidebarFooter>
            <SidebarUser user={adminSidebarConfig.user} />
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>
        <SidebarInset>
          <section className="flex-1 py-0 px-3 overflow-auto bg-(--dashboard-bg-color) flex flex-col gap-0 ease-in-out delay-150">
            <header className="container mx-auto flex h-16 shrink-0 items-center justify-between gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
              <div className="flex items-center gap-2 px-4">
                <SidebarTrigger className="-ml-1" />
                <Separator
                  orientation="vertical"
                  className="mr-2 data-[orientation=vertical]:h-4"
                />
                <Breadcrumb>
                  <BreadcrumbList>
                    {/* {crumbs?.map((crumb, index) => (
                        <>
                          <BreadcrumbItem className="hidden md:block">
                            <BreadcrumbLink href={crumb.url}>
                              {crumb.text}
                            </BreadcrumbLink>
                          </BreadcrumbItem>
                          {index !== crumbs?.length - 1 && (
                            <BreadcrumbSeparator className="hidden md:block" />
                          )}
                        </>
                      ))} */}
                    <BreadcrumbItem className="hidden md:block">
                      <BreadcrumbLink href="#">Orgs</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator className="hidden md:block" />
                    <BreadcrumbItem>
                      <BreadcrumbPage>Add Org</BreadcrumbPage>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>
              </div>
              <QuickAccess />
            </header>
            <div className="container mx-auto h-full">
              <Outlet />
            </div>
          </section>
        </SidebarInset>
      </SidebarProvider>
    </BreadCrumbProvider>
  );
};

export default AdminDashboardLayout;
