import React from "react";
import { cn } from "@/lib/utils";

export const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn("flex items-center gap-2 font-bold tracking-tighter text-2xl", className)}>
      <span className="bg-anthracite text-off-white px-2 py-0.5 rounded">MK</span>
      <span className="text-anthracite">GROUP</span>
    </div>
  );
};
