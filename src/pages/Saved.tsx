import { User } from "lucide-react";
import { ScholarshipCard } from "@/components/ScholarshipCard";
import { useFavorites } from "@/hooks/useFavorites";
import { scholarships } from "@/lib/scholarships";

export const Saved = () => {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  const savedScholarships = scholarships.filter((s) => favorites.includes(s.id));

  return (
    <div className="min-h-screen pb-20 md:pb-8">
      <div className="container px-4 py-6 space-y-6">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <User className="h-8 w-8 text-muted-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Saved</h1>
            <p className="text-muted-foreground">
              You have saved {favorites.length} {favorites.length === 1 ? "item" : "items"}
            </p>
          </div>
        </div>

        {savedScholarships.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {savedScholarships.map((scholarship) => (
              <ScholarshipCard
                key={scholarship.id}
                scholarship={scholarship}
                isFavorite={isFavorite(scholarship.id)}
                onToggleFavorite={() => toggleFavorite(scholarship.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              Vous n'avez pas encore de bourses sauvegardées
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
