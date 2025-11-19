import { ReactNode } from "react";

interface HexFrameProps {
  children: ReactNode;
  size?: "sm" | "md" | "lg";
  glowIntensity?: "low" | "medium" | "high";
}

const HexFrame = ({ children, size = "lg", glowIntensity = "high" }: HexFrameProps) => {
  const sizeClasses = {
    sm: "w-48 h-48",
    md: "w-64 h-64",
    lg: "w-80 h-96 md:w-96 md:h-[32rem]",
  };

  const glowClasses = {
    low: "glow-neon",
    medium: "glow-neon",
    high: "glow-neon-lg",
  };

  return (
    <div className={`relative ${sizeClasses[size]}`}>
      {/* Hexagon background with glow */}
      <div
        className={`absolute inset-0 ${glowClasses[glowIntensity]}`}
        style={{
          clipPath: "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)",
          background: "linear-gradient(135deg, hsl(187 100% 50%), hsl(187 100% 60%))",
        }}
      />
      
      {/* Content container */}
      <div
        className="absolute inset-2 overflow-hidden flex items-center justify-center"
        style={{
          clipPath: "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)",
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default HexFrame;
