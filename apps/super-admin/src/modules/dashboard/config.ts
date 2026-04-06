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
    {
      title: "Admins",
      url: PAGE_ROUTES.ADD_ADMIN,
      icon: Users,
    },
  ],
  user: {
    name: "Susla Super Admin",
    email: "superadmin@susla.op",
    avatar: "/avatars/shadcn.jpg",
  },
};

export { adminSidebarConfig };
