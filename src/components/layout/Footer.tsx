export function Footer() {
  return (
    <footer className="border-t border-primary/10 py-16 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 text-center">
        <div className="mb-8">
          <p className="text-2xl font-bold tracking-tighter">
            Roshany <span className="text-primary text-glow">Shan</span>
          </p>
        </div>
        <p className="text-sm text-muted-foreground max-w-md mx-auto mb-8">
          A passionate learner and developer building the future of the web.
        </p>
        <div className="flex justify-center gap-8 mb-8">
          {["About", "Education", "Skills", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium hover:text-primary transition-all">
              {item}
            </a>
          ))}
        </div>
        <div className="border-t border-primary/10 pt-8">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} <span className="text-primary">Roshany</span>. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
