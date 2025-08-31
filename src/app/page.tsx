import { SelectorSection } from "@/Components/Selection/SelectorSection";

export default function Home() {
  return (
     <div className="min-h-screen">
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              When Should You
              <br />
              <span className="text-4xl md:text-6xl">
                be at the Airport?
              </span>
            </h1>
            <p className="text-lg md:text-xl max-w-lg mx-auto">
              Take a look at how when you should get to the airport depending on your departure time.
            </p>
          </div>

          <SelectorSection/>

          <div className="text-center mt-8">
            <p className="text-sm text-muted-foreground">
              Please not the time recommended is NOT 100% accurate*.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
