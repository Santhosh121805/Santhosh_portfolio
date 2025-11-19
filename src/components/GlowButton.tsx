import { ReactNode } from "react";
import { Button } from "@/components/ui/button";

interface GlowButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}

const GlowButton = ({ children, onClick, className = "" }: GlowButtonProps) => {
  return (
    <Button
      onClick={onClick}
      className={`
        relative px-8 py-6 text-lg font-medium
        bg-neon text-background
        rounded-full
        transition-all duration-300
        hover:scale-105
        glow-neon
        hover:glow-neon-lg
        ${className}
      `}
    >
      {children}
    </Button>
  );
};

export default GlowButton;
