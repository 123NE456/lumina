import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface FilterDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = [
  { value: "all", label: "Toutes les bourses" },
  { value: "Informatique", label: "Informatique" },
  { value: "Sciences", label: "Sciences" },
  { value: "Droit", label: "Droit" },
  { value: "Santé", label: "Santé" },
  { value: "Business", label: "Business" },
  { value: "International", label: "International" },
];

export const FilterDialog = ({
  open,
  onOpenChange,
  selectedCategory,
  onCategoryChange,
}: FilterDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Filtrer les bourses</DialogTitle>
          <DialogDescription>
            Sélectionnez une catégorie pour affiner votre recherche
          </DialogDescription>
        </DialogHeader>
        <RadioGroup value={selectedCategory} onValueChange={onCategoryChange}>
          <div className="space-y-3">
            {categories.map((category) => (
              <div key={category.value} className="flex items-center space-x-2">
                <RadioGroupItem value={category.value} id={category.value} />
                <Label
                  htmlFor={category.value}
                  className="flex-1 cursor-pointer text-base"
                >
                  {category.label}
                </Label>
              </div>
            ))}
          </div>
        </RadioGroup>
        <div className="flex justify-end gap-2 mt-4">
          <Button
            variant="outline"
            onClick={() => {
              onCategoryChange("all");
            }}
          >
            Réinitialiser
          </Button>
          <Button onClick={() => onOpenChange(false)}>Enregistrer et appliquer</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
