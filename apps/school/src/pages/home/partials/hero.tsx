import { Button, DotPattern, RenderCanvas } from "@core/ui";
import { Link } from "react-router-dom";

export function Hero() {
  return (
    <div className="animation-delay-8 animate-fadeIn flex flex-col items-center justify-center px-4 text-center">
      <div className="mt-4 mb-10 md:mt-6">
        <div className="px-2">
          <div className=" relative mx-auto h-full max-w-5xl border mask-[radial-gradient(800rem_96rem_at_center,white,transparent)] p-6 md:px-10 md:py-12">
            <DotPattern />
            <h1 className="flex flex-col px-3 py-2 text-center text-5xl leading-none font-semibold tracking-tight select-none md:flex-col md:text-8xl lg:flex-row lg:text-8xl">
              Your All-in-One Platform for Smarter Schools.
            </h1>
            <div className="flex items-center justify-center gap-1">
              <span className="relative flex h-3 w-3 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
              </span>
              <p className="text-xs text-green-500">Available Now</p>
            </div>
          </div>
        </div>

        <h1 className="mt-8 text-2xl md:text-2xl">
          Explore a smarter way to manage your{" "}
          <span className="text-primary font-bold">school </span> community.
        </h1>

        <p className="md:text-md text-muted-foreground mx-auto mt-2 mb-16 max-w-2xl px-6 text-sm sm:px-6 md:max-w-4xl md:px-20 lg:text-lg">
          From student records to performance tracking — all in one place.
        </p>
        <div className="flex justify-center gap-2">
          <Link to={"/"}>
            <Button className="cursor-pointer" variant="default" size="lg">
              Start Project
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

const HeroSection = () => {
  return (
    <section className="relative min-h-svh w-full overflow-y-auto">
      <RenderCanvas
        lineWidth={20}
        trails={100}
        width={window?.innerWidth}
        height={window?.innerHeight}
        className="absolute inset-0"
      />
      <div className="relative z-40 flex min-h-svh items-center justify-center">
        <Hero />
      </div>
    </section>
  );
};

export default HeroSection;
