import { PAGE_ROUTES } from "@/config/routes";
import {
  Card,
  SectionDescription,
  SectionHeader,
  SectionTitle,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@core/ui";
import { Key } from "lucide-react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

const tabsConfig = [
  {
    name: "Default Password",
    url: PAGE_ROUTES.ADMIN.SETTINGS_DEFAULT_PASSWORD,
    icon: Key,
  },
];

const AdminSettings = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const currentTab = tabsConfig.find((tab) => tab.url === location.pathname);

  return (
    <Card>
      <SectionHeader>
        <SectionTitle>Settings</SectionTitle>
        <SectionDescription>
          Manage your school settings here
        </SectionDescription>
      </SectionHeader>
      <Tabs
        value={currentTab?.url}
        defaultValue={tabsConfig[0].url}
        className="gap-4 sm:w-auto w-full my-4"
      >
        <TabsList variant="line" className="py-0 h-auto">
          {Object.values(tabsConfig).map((tab) => (
            <TabsTrigger
              className="text-sm"
              key={tab.url}
              value={tab.url}
              onClick={() => navigate(tab.url)}
            >
              <div className="flex items-center gap-1">
                <tab.icon width={16} height={16} />
                <div>{tab.name}</div>
              </div>
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <Outlet />
    </Card>
  );
};

export default AdminSettings;
