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
  SidebarItem,
  SidebarMain,
  // useBreadCrumbs,
} from "@core/ui";
import { Link, Outlet } from "react-router-dom";
import { teacherSidebarConfig } from "./config";
import { ChevronDown, ExternalLink, Target } from "lucide-react";
import { PAGE_ROUTES } from "@/config/routes";
import { DashboardProvider } from "@/context/dashboard-context";
import { useDashboard } from "@/hooks/use-dashboard";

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
          <Link
            className="flex items-center"
            to={PAGE_ROUTES.ADMIN.STUDENTS_ADD}
          >
            <ExternalLink className="mr-2" />
            Create student
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const UserDetails = () => {
  const { user } = useDashboard();
  return (
    <SidebarUser
      user={{
        name: user?.full_name ?? "",
        email: user?.email ?? "",
        avatar: "/avatars/shadcn.jpg",
      }}
    />
  );
};

const TeacherDashboardLayout = () => {
  // const { crumbs } = useBreadCrumbs();

  return (
    <DashboardProvider>
      <BreadCrumbProvider>
        <SidebarProvider>
          <Sidebar collapsible="icon">
            <SidebarHeader>
              <SidebarTitle title="K.E.Boards High School" subtitle="Dharwad" />
            </SidebarHeader>
            <SidebarContent>
              <SidebarItem items={teacherSidebarConfig.dashboard} />

              <SidebarMain
                items={teacherSidebarConfig.myClasses}
                title="My Classes"
              />
            </SidebarContent>
            <SidebarFooter>
              <UserDetails />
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
                        <BreadcrumbLink href="#">Students</BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator className="hidden md:block" />
                      <BreadcrumbItem>
                        <BreadcrumbPage>Add Student</BreadcrumbPage>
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
    </DashboardProvider>
  );
};

export default TeacherDashboardLayout;
