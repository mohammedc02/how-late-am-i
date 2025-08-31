import { ReactNode } from "react";

export function Button({ children }: { children: ReactNode }) {
  return ( 
      <button className="bg-transparent text-white font-bold py-2 px-4 rounded border border-white">
        {children}
      </button>
    );
}