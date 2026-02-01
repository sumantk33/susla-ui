import { APIProvider } from "@core/ui";
import { Contact } from "./partials/contact";
import FooterSection from "./partials/footer";
import Header, { type NavigationSection } from "./partials/header";
import HeroSection from "./partials/hero";
import { PAGE_ROUTES } from "@/config/routes";
import { API_BASE_URL } from "@/config/api-routes";

const navigationData: NavigationSection[] = [
  {
    title: "Home",
    href: "#",
  },
  {
    title: "Products",
    href: "#",
  },
  {
    title: "About Us",
    href: "#",
  },
  {
    title: "Contacts",
    href: "#",
  },
];

const HomePage = () => {
  return (
    <APIProvider
      redirectPath={PAGE_ROUTES.LANDING}
      tokenKey="token"
      baseURL={API_BASE_URL}
    >
      <div className="relative">
        <title>Susla</title>
        <meta name="author" content="Susla" />
        <meta name="keywords" content={"Susla, School Management"} />
        <Header navigationData={navigationData} />

        <HeroSection />
        <Contact />
        <FooterSection />
      </div>
    </APIProvider>
  );
};

export default HomePage;
