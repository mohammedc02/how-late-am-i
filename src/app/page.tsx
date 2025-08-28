import { AirportSelector } from "@/Components/AiportSelector";
import { Button } from "@/Components/Button";
import { DepartureSelector } from "@/Components/DepartureSelector";
import Image from "next/image";

export default function Home() {
  return (
     <div className="min-h-screen">
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              When Should You
              <br />
              <span className="text-5xl">
                be at the Airport?
              </span>
            </h1>
            <p className="text-xl max-w-lg mx-auto">
              Take a look at how when you should get to the airport depending on your departure time.
            </p>
          </div>

          <div className="rounded-2xl p-8 md:p-10 border">
            <div className="flex flex-row justify-between space-y-8">
              <AirportSelector />
              <DepartureSelector />
            </div>
            <div className ="flex justify-center">
            <Button>Calculate</Button>
            </div>
          </div>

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
