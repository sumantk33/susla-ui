import { PAGE_ROUTES } from "@/config/routes";
import { Users } from "lucide-react";

const adminSidebarConfig = {
  backOffice: [
    {
      title: "Organizations",
      url: PAGE_ROUTES.ORG,
      icon: Users,
      items: [
        {
          title: "View Orgs",
          url: PAGE_ROUTES.ORG,
        },
        {
          title: "Add Org",
          url: PAGE_ROUTES.ADD_ORG,
        },
      ],
    },
  ],
  user: {
    name: "Susheel Kumar Binga",
    email: "susheel@keboards.com",
    avatar: "/avatars/shadcn.jpg",
  },
};

export { adminSidebarConfig };
