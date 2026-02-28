import { API_BASE_URL } from "@/config/api-routes";
import { PAGE_ROUTES } from "@/config/routes";
import { APIProvider } from "@core/ui";
import { Linkedin, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

const PublicPagesLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <APIProvider
      redirectPath={PAGE_ROUTES.LANDING}
      tokenKey="token"
      baseURL={API_BASE_URL}
    >
      <title>Susla</title>
      <meta name="author" content="Susla" />
      <meta name="keywords" content={"Susla, School Management"} />
      <nav className="sticky top-0 z-50 bg-white shadow-md py-4">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-3xl font-black text-blue-800 tracking-tighter italic">
            <Link to={PAGE_ROUTES.LANDING}>RAMAYAK</Link>
          </div>
          <div className="hidden lg:flex space-x-8 font-bold text-gray-600">
            <a href="#features" className="hover:text-blue-600">
              Features
            </a>
            <a href="#dashboards" className="hover:text-blue-600">
              Portals
            </a>
            <a href="#pricing" className="hover:text-blue-600">
              Pricing
            </a>
            <Link
              to={PAGE_ROUTES.TERMS_AND_CONDITIONS}
              className="hover:text-blue-600"
            >
              Terms and Conditions
            </Link>
            <Link
              to={PAGE_ROUTES.PRIVACY_POLICY}
              className="hover:text-blue-600"
            >
              Privacy Policy
            </Link>
          </div>
          <div className="flex items-center space-x-5">
            <Link
              to={PAGE_ROUTES.ADMIN.LOGIN}
              className="text-sm font-bold text-gray-500 hover:text-blue-600"
            >
              Staff/Parent Login
            </Link>
            <a
              href="#"
              className="bg-[#facc15] text-blue-900 px-6 py-2 rounded-lg font-black shadow-lg hover:bg-yellow-500 transition"
            >
              BOOK A DEMO
            </a>
          </div>
        </div>
      </nav>
      {children}

      <footer className="bg-gray-950 text-gray-400 py-16">
        <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <div className="text-3xl font-black text-white mb-6 tracking-tighter italic">
              RAMAYAK
            </div>
            <p className="text-sm leading-relaxed">
              The most trusted ERP for modern educational institutions
              worldwide. Built for security, designed for users.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <a href="#" className="hover:text-blue-500">
                  Admin Portal
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-500">
                  Teacher Portal
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-500">
                  Student Portal
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-500">
                  Parent Mobile App
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Compliance</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link
                  to={PAGE_ROUTES.TERMS_AND_CONDITIONS}
                  className="hover:text-blue-500"
                >
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link
                  to={PAGE_ROUTES.PRIVACY_POLICY}
                  className="hover:text-blue-500"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Contact Us</h4>
            <p className="text-sm mb-4">
              24/7 Support Hotline:
              <br />
              <span className="text-white font-bold">+1 (800) RAMAYAK</span>
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition"
              >
                <Linkedin className="text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition"
              >
                <Twitter className="text-white" />
              </a>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-16 pt-8 border-t border-gray-900 text-center text-xs">
          &copy; 2026 Ramayak Technologies. All Rights Reserved.
        </div>
      </footer>
    </APIProvider>
  );
};

export default PublicPagesLayout;
