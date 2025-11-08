import { Menu } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";

export const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full gradient-primary shadow-md">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm">
            <span className="text-xl font-bold text-primary-foreground">*|*</span>
          </div>
          <span className="text-xl font-bold text-primary-foreground">DIF-Info</span>
        </Link>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-white/20">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-64">
            <nav className="flex flex-col gap-4 mt-8">
              <Link
                to="/"
                onClick={() => setOpen(false)}
                className="text-lg font-medium hover:text-primary transition-smooth"
              >
                Rechercher
              </Link>
              <Link
                to="/saved"
                onClick={() => setOpen(false)}
                className="text-lg font-medium hover:text-primary transition-smooth"
              >
                Favoris
              </Link>
              <Link
                to="/"
                onClick={() => setOpen(false)}
                className="text-lg font-medium hover:text-primary transition-smooth"
              >
                À propos
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};
