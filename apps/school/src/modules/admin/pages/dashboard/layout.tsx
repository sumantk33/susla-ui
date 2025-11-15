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
} from "@core/ui";
import { Outlet } from "react-router-dom";
import { adminSidebarConfig } from "./config";

const AdminDashboardLayout = () => {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <SidebarTitle title="K.E.Boards High School" subtitle="Dharwad" />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMain items={adminSidebarConfig.academics} title="Academics" />
          <SidebarMain items={adminSidebarConfig.office} title="Office" />
        </SidebarContent>
        <SidebarFooter>
          <SidebarUser user={adminSidebarConfig.user} />
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <section className="flex-1 py-0 px-3 overflow-auto bg-(--dashboard-bg-color) flex flex-col gap-0 ease-in-out delay-150">
          <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
            <div className="flex items-center gap-2 px-4">
              <SidebarTrigger className="-ml-1" />
              <Separator
                orientation="vertical"
                className="mr-2 data-[orientation=vertical]:h-4"
              />
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem className="hidden md:block">
                    <BreadcrumbLink href="#">Students</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator className="hidden md:block" />
                  <BreadcrumbItem>
                    <BreadcrumbPage>Add Student</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>
          </header>
          <Outlet />
        </section>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default AdminDashboardLayout;
