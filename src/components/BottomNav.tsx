import { Search, Heart, SlidersHorizontal } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

interface BottomNavProps {
  onFilterClick: () => void;
}

export const BottomNav = ({ onFilterClick }: BottomNavProps) => {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden gradient-primary shadow-[0_-4px_20px_-4px_rgba(123,66,246,0.3)]">
      <div className="flex items-center justify-around h-16 px-4">
        <Link
          to="/"
          className={cn(
            "flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-smooth",
            location.pathname === "/"
              ? "text-primary-foreground"
              : "text-primary-foreground/70 hover:text-primary-foreground"
          )}
        >
          <Search className="h-6 w-6" />
          <span className="text-xs font-medium">Search</span>
        </Link>

        <Link
          to="/saved"
          className={cn(
            "flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-smooth",
            location.pathname === "/saved"
              ? "text-primary-foreground"
              : "text-primary-foreground/70 hover:text-primary-foreground"
          )}
        >
          <Heart className="h-6 w-6" />
          <span className="text-xs font-medium">Saved</span>
        </Link>

        <button
          onClick={onFilterClick}
          className="flex flex-col items-center gap-1 px-4 py-2 rounded-lg text-primary-foreground/70 hover:text-primary-foreground transition-smooth"
        >
          <SlidersHorizontal className="h-6 w-6" />
          <span className="text-xs font-medium">Filter</span>
        </button>
      </div>
    </nav>
  );
};
