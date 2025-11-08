import { Heart, ImageIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { Scholarship } from "@/types/scholarship";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

interface ScholarshipCardProps {
  scholarship: Scholarship;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export const ScholarshipCard = ({
  scholarship,
  isFavorite,
  onToggleFavorite,
}: ScholarshipCardProps) => {
  return (
    <div className="group relative bg-card rounded-2xl shadow-card hover:shadow-hover transition-smooth overflow-hidden animate-fade-in">
      <Link to={`/scholarship/${scholarship.id}`} className="block">
        <div className="relative aspect-video bg-secondary overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center gradient-card">
            <ImageIcon className="h-16 w-16 text-primary" />
          </div>
        </div>

        <div className="p-4 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-lg font-bold text-card-foreground group-hover:text-primary transition-smooth line-clamp-2">
              {scholarship.title}
            </h3>
          </div>

          <p className="text-sm text-muted-foreground line-clamp-2">
            {scholarship.description}
          </p>

          <div className="flex items-center gap-2 pt-2">
            <span className="inline-block px-3 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-full">
              {scholarship.category}
            </span>
            {scholarship.amount && (
              <span className="text-xs font-semibold text-primary">
                {scholarship.amount}
              </span>
            )}
          </div>
        </div>
      </Link>

      <Button
        variant="ghost"
        size="icon"
        onClick={(e) => {
          e.preventDefault();
          onToggleFavorite();
        }}
        className={cn(
          "absolute top-3 right-3 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white transition-smooth",
          isFavorite && "text-destructive"
        )}
      >
        <Heart className={cn("h-5 w-5", isFavorite && "fill-current")} />
      </Button>
    </div>
  );
};
