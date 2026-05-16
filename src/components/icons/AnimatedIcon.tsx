"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface AnimatedIconProps {
  icon: LucideIcon;
  size?: number;
  className?: string;
}

// Map of common Lucide icon names to their SVG paths for true stroke animation
const iconPaths: Record<string, string[]> = {
  "Droplets": ["M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"],
  "Box": [
    "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",
    "m3.3 7 8.7 5 8.7-5",
    "M12 22V12"
  ],
  "Maximize": [
    "M8 3H5a2 2 0 0 0-2 2v3",
    "M21 8V5a2 2 0 0 0-2-2h-3",
    "M3 16v3a2 2 0 0 0 2 2h3",
    "M16 21h3a2 2 0 0 0 2-2v-3"
  ],
  "Layers": [
    "M12 2 2 7l10 5 10-5-10-5z",
    "M2 17l10 5 10-5",
    "M2 12l10 5 10-5"
  ],
  "Home": ["m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z", "M9 22V12h6v10"],
  "Building2": [
    "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",
    "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",
    "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",
    "M10 6h4",
    "M10 10h4",
    "M10 14h4",
    "M10 18h4"
  ]
};

export const AnimatedIcon = ({ icon: Icon, size = 24, className }: AnimatedIconProps) => {
  // Lucide components often have displayName like "Droplets"
  const name = Icon.displayName || Icon.name || "";
  const paths = iconPaths[name];

  return (
    <div className={cn("relative p-2", className)}>
      {paths ? (
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-travertine"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {paths.map((d, i) => (
            <motion.path
              key={i}
              d={d}
              variants={{
                initial: { pathLength: 0, opacity: 0 },
                animate: { pathLength: 1, opacity: 1 }
              }}
              transition={{ 
                duration: 1.5, 
                ease: "easeInOut", 
                delay: i * 0.1 
              }}
            />
          ))}
        </motion.svg>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Icon size={size} strokeWidth={1.5} className="text-travertine" />
        </motion.div>
      )}
    </div>
  );
};
