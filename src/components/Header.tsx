'use client'

import { Button } from "./ui/button";
import { useState } from "react";
import { Menu, X } from "lucide-react";
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return <header className="w-full bg-background border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo - with image */}
          <a href="/" className="flex items-center">
            <img 
              src="/lovable-uploads/873b4677-f4a0-406d-bdd4-e88e38fb70db.png" 
              alt="Groot Online Logo" 
              className="h-14" 
              suppressHydrationWarning
            />
          </a>

          {/* Desktop Navigation - exact JustRank style */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="/" className="text-muted-foreground hover:text-foreground transition-colors">
              Home
            </a>
            <a href="/#linear-method" className="text-muted-foreground hover:text-foreground transition-colors">
              Werkwijze
            </a>
            <a href="/over-ons" className="text-muted-foreground hover:text-foreground transition-colors">
              Over ons
            </a>
          </nav>

          {/* CTA Button - exact JustRank green style */}
          <div className="hidden md:flex items-center">
            <Button asChild className="bg-primary text-white hover:bg-primary/90 font-semibold px-6">
              <a href="/start-direct">Start direct</a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-foreground">
              {isMenuOpen ? <X className="h-5 w-5" suppressHydrationWarning /> : <Menu className="h-5 w-5" suppressHydrationWarning />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && <div className="md:hidden border-t border-border">
            <nav className="flex flex-col space-y-4 py-4">
              <a href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                Home
              </a>
              <a href="/#linear-method" className="text-muted-foreground hover:text-foreground transition-colors">
                Werkwijze
              </a>
              <a href="/over-ons" className="text-muted-foreground hover:text-foreground transition-colors">
                Over ons
              </a>
              <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold w-fit">
                <a href="/start-direct">Start direct</a>
              </Button>
            </nav>
          </div>}
      </div>
    </header>;
};
export default Header;