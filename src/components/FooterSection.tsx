const FooterSection = () => (
  <footer className="py-8 border-t border-border/30">
    <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
      <span className="text-sm text-muted-foreground font-mono">
        {"<"}<span className="text-primary">Dev</span>{" />"} © {new Date().getFullYear()}
      </span>
      <p className="text-xs text-muted-foreground">
        Designed & built with precision.
      </p>
    </div>
  </footer>
);

export default FooterSection;
