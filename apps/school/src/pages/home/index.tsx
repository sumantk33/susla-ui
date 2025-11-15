import { Contact } from "./partials/contact";
import FooterSection from "./partials/footer";
import Header, { type NavigationSection } from "./partials/header";
import HeroSection from "./partials/hero";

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
    <div className="relative">
      <title>Susla</title>
      <meta name="author" content="Susla" />
      <meta name="keywords" content={"Susla, School Management"} />
      <Header navigationData={navigationData} />

      <HeroSection />
      <Contact />
      <FooterSection />
    </div>
  );
};

export default HomePage;
