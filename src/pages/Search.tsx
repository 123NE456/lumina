import { useState, useEffect } from "react";
import { Search as SearchIcon, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScholarshipCard } from "@/components/ScholarshipCard";
import { useFavorites } from "@/hooks/useFavorites";
import { scholarships } from "@/lib/scholarships";
import { FilterDialog } from "@/components/FilterDialog";
import { useToast } from "@/hooks/use-toast";

const FILTER_KEY = "first-info-filter";

interface SearchProps {
  onFilterOpen: (open: boolean) => void;
  filterOpen: boolean;
}

export const Search = ({ onFilterOpen, filterOpen }: SearchProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const { toggleFavorite, isFavorite } = useFavorites();
  const { toast } = useToast();

  // Charger le filtre sauvegardé au démarrage
  useEffect(() => {
    const savedFilter = localStorage.getItem(FILTER_KEY);
    if (savedFilter) {
      setSelectedCategory(savedFilter);
    }
  }, []);

  // Sauvegarder le filtre quand il change
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    localStorage.setItem(FILTER_KEY, category);
    
    if (category !== "all") {
      toast({
        title: "Filtre enregistré",
        description: `Les even de type "${category}" seront affichées par défaut`,
      });
    }
  };

  // Réinitialiser le filtre
  const resetFilter = () => {
    setSelectedCategory("all");
    localStorage.removeItem(FILTER_KEY);
    toast({
      title: "Filtre réinitialisé",
      description: "Toutes les even seront affichées par défaut",
    });
  };

  const filteredScholarships = scholarships.filter((scholarship) => {
    const matchesSearch =
      scholarship.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scholarship.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || scholarship.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const quickFilters = [
    { value: "all", label: "Toutes les catégories" },
    { value: "Informatique", label: "Informatique" },
    { value: "Sciences", label: "Sciences" },
    { value: "Droit", label: "Droit" },
    { value: "Santé", label: "Santé" },
    { value: "Business", label: "Business" },
    { value: "International", label: "International" },
    { value: "Bourse", label: "Bourses" },
    { value: "Bourse Internationale", label: "Bourses Internationales" },
    { value: "Hackathon", label: "Hackathons" },
    { value: "Certification Gratuite", label: "Certifications Gratuites" },
    { value: "Certification", label: "Certifications" },
    { value: "Entrepreneuriat", label: "Entrepreneuriat" },
    { value: "Innovation", label: "Innovation" },
    { value: "Culture Générale", label: "Culture Générale" },
 
  
  ];

  return (
    <div className="min-h-screen pb-20 md:pb-8">
      <div className="container px-4 py-6 space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Rechercher un Hackathon/Concour</h1>
          <p className="text-muted-foreground">
            Découvrez les événements qui correspondent à votre profil
          </p>
        </div>

        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Rechercher par titre, domaine..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 text-base rounded-xl"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {quickFilters.map((filter) => (
            <Button
              key={filter.value}
              variant={selectedCategory === filter.value ? "default" : "outline"}
              size="sm"
              onClick={() => handleCategoryChange(filter.value)}
              className="rounded-full transition-all"
            >
              {filter.label}
            </Button>
          ))}
        </div>

        {selectedCategory !== "all" && (
          <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-primary/10 border border-primary/20">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground">Filtre actif:</span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-sm font-semibold bg-primary text-primary-foreground rounded-full">
                {selectedCategory}
              </span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={resetFilter}
              className="h-8 gap-1.5 text-xs hover:bg-destructive/10 hover:text-destructive"
            >
              <X className="h-3.5 w-3.5" />
              Réinitialiser
            </Button>
          </div>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredScholarships.map((scholarship) => (
            <ScholarshipCard
              key={scholarship.id}
              scholarship={scholarship}
              isFavorite={isFavorite(scholarship.id)}
              onToggleFavorite={() => toggleFavorite(scholarship.id)}
            />
          ))}
        </div>

        {filteredScholarships.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              Aucune bourse ne correspond à vos critères de recherche
            </p>
          </div>
        )}
      </div>

      <FilterDialog
        open={filterOpen}
        onOpenChange={onFilterOpen}
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
      />
    </div>
  );
};
