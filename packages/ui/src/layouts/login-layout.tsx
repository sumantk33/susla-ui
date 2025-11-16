import { AtSignIcon, ChevronLeftIcon } from "lucide-react";
import { Button } from "../components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../components/ui/input-group";
import { FloatingPaths } from "../components/login";
import { AppLogo } from "../assets/logo";
import { Link } from "react-router-dom";

interface LoginLayoutProps {
  subtitle?: string;
}

export const LoginLayout = (props: LoginLayoutProps) => {
  const { subtitle = "login to access your dashboard." } = props;
  return (
    <main className="relative md:h-screen md:overflow-hidden lg:grid lg:grid-cols-2">
      <div className="relative flex flex-col h-full border-r bg-secondary p-10 dark:bg-secondary/20">
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-background" />
        <AppLogo className="mr-auto h-5 z-99" />
        <div className="absolute inset-0">
          <FloatingPaths position={1} />
          <FloatingPaths position={-1} />
        </div>
      </div>
      <div className="relative flex min-h-screen flex-col justify-center p-4">
        <div
          aria-hidden
          className="-z-10 absolute inset-0 isolate opacity-60 contain-strict"
        >
          <div className="-translate-y-87.5 absolute top-0 right-0 h-320 w-140 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,--theme(--color-foreground/.06)_0,hsla(0,0%,55%,.02)_50%,--theme(--color-foreground/.01)_80%)]" />
          <div className="absolute top-0 right-0 h-320 w-60 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,--theme(--color-foreground/.04)_0,--theme(--color-foreground/.01)_80%,transparent_100%)] [translate:5%_-50%]" />
          <div className="-translate-y-87.5 absolute top-0 right-0 h-320 w-60 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,--theme(--color-foreground/.04)_0,--theme(--color-foreground/.01)_80%,transparent_100%)]" />
        </div>
        <Button asChild className="absolute top-7 left-5" variant="ghost">
          <Link to="/">
            <ChevronLeftIcon />
            Home
          </Link>
        </Button>
        <div className="mx-auto space-y-4 sm:w-sm">
          <AppLogo className="h-5 lg:hidden mx-auto mb-10" />
          <div className="flex flex-col space-y-1">
            <h1 className="font-bold text-2xl tracking-wide">Sign In</h1>
            <p className="text-base text-muted-foreground">{subtitle}</p>
          </div>

          <form className="space-y-2">
            <p className="text-start text-muted-foreground text-xs">
              Enter your email address to sign in
            </p>
            <InputGroup>
              <InputGroupInput
                placeholder="your.email@gmail.com"
                type="email"
              />
              <InputGroupAddon>
                <AtSignIcon />
              </InputGroupAddon>
            </InputGroup>

            <p className="text-start text-muted-foreground text-xs">
              Enter your password
            </p>
            <InputGroup>
              <InputGroupInput placeholder="********" type="password" />
            </InputGroup>

            <Button className="w-full mt-4" type="button">
              Login
            </Button>
          </form>
          <p className="mt-8 text-muted-foreground text-sm">
            By clicking continue, you agree to our{" "}
            <Link
              className="underline underline-offset-4 hover:text-primary"
              to="#"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              className="underline underline-offset-4 hover:text-primary"
              to="#"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  );
};
