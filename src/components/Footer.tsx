const Footer = () => {
  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 mb-12">
            {/* Company info - takes up more space */}
            <div className="lg:col-span-6">
              <img 
                src="/lovable-uploads/873b4677-f4a0-406d-bdd4-e88e38fb70db.png" 
                alt="Groot Online Logo" 
                className="h-16 mb-6" 
                suppressHydrationWarning
              />
               <p className="text-muted-foreground leading-relaxed max-w-lg mb-6">
                 Groot Online is een SEO bureau uit Utrecht dat MKB-bedrijven vanaf €1M omzet helpt groeien via moderne zoekkanalen. Met meer dan 50 cases zorgen we dat SEO niet voelt als kostenpost, maar als een kanaal dat structureel bijdraagt aan je groei.
               </p>
            </div>
            
            {/* Company links */}
            <div className="lg:col-span-3">
              <h4 className="font-semibold text-foreground mb-4">Bedrijf</h4>
              <nav className="space-y-3">
                <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                  Over ons
                </a>
                <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                  Start direct
                </a>
                <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                  Privacy beleid
                </a>
                <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                  Algemene voorwaarden
                </a>
              </nav>
            </div>
            
            {/* Contact info */}
            <div className="lg:col-span-3">
              <h4 className="font-semibold text-foreground mb-4">Contact</h4>
              <div className="space-y-2 text-muted-foreground">
                <p className="font-medium text-foreground">SEO Bureau Utrecht</p>
                <address className="not-italic">
                  <p>Amalialaan 41</p>
                  <p>3743 KE Baarn, Utrecht</p>
                </address>
                <p className="pt-2">
                  <span className="text-sm text-muted-foreground/80">KVK:</span> 63827913
                </p>
              </div>
            </div>
          </div>
          
          {/* Bottom bar */}
          <div className="pt-8 border-t border-border">
            <div className="flex flex-col items-center justify-center gap-4 text-center">
              <p className="text-sm text-muted-foreground">
                &copy; 2025 Groot Online. Alle rechten voorbehouden.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;