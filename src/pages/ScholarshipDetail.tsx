import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Share2, Heart, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { scholarships } from "@/lib/scholarships";
import { useFavorites } from "@/hooks/useFavorites";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export const ScholarshipDetail = () => {
  const { id } = useParams();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { toast } = useToast();

  const scholarship = scholarships.find((s) => s.id === id);

  if (!scholarship) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4"> introuvable</h1>
          <Link to="/">
            <Button>Retour à la recherche</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: scholarship.title,
          text: scholarship.description,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        toast({
          title: "Lien copié",
          description: "Le lien a été copié dans le presse-papiers",
        });
      }
    } catch (error) {
      console.error("Error sharing:", error);
    }
  };

  return (
    <div className="min-h-screen pb-8">
      <div className="container max-w-2xl px-4 py-6 space-y-6">
        <Link to="/">
          <Button variant="ghost" size="sm" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Retour
          </Button>
        </Link>

        <div className="bg-card rounded-2xl shadow-card overflow-hidden animate-scale-in">
          <div className="relative aspect-video bg-secondary overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center gradient-card">
              <ImageIcon className="h-24 w-24 text-primary" />
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => toggleFavorite(scholarship.id)}
              className={cn(
                "absolute top-4 right-4 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white",
                isFavorite(scholarship.id) && "text-destructive"
              )}
            >
              <Heart
                className={cn(
                  "h-6 w-6",
                  isFavorite(scholarship.id) && "fill-current"
                )}
              />
            </Button>
          </div>

          <div className="p-6 space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-card-foreground mb-3">
                {scholarship.title}
              </h1>
              <span className="inline-block px-3 py-1 text-sm font-medium bg-primary text-primary-foreground rounded-full">
                {scholarship.category}
              </span>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              {scholarship.description}
            </p>

            <div className="space-y-3">
              <h2 className="text-xl font-bold">Détails des infos</h2>
              <div className="space-y-2">
                {scholarship.details.map((detail, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-2 p-3 rounded-lg bg-secondary/50"
                  >
                    <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    <p className="text-sm text-card-foreground">{detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <Button
              onClick={handleShare}
              className="w-full gap-2 h-12 text-base rounded-xl"
            >
              <Share2 className="h-5 w-5" />
              Partager
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
