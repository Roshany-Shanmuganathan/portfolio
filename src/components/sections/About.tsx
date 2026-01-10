export function About() {
  return (
    <section id="about" className="py-20 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-8">
              About <span className="text-primary text-glow">Me</span>
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                As a motivated undergraduate learner, I am deeply passionate about building practical technical skills in the ever-evolving field of web development.
              </p>
              <p>
                Currently focusing on Full Stack Web Development, I am known for my adaptability and strong problem-solving abilities. I thrive on challenges and am always eager to learn and implement new technologies to create impactful digital experiences.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-8">
            <div className="bg-secondary/50 backdrop-blur-sm border border-primary/20 p-8 rounded-3xl glow-border">
              <h3 className="text-xl font-bold text-primary mb-4">Languages</h3>
              <div className="flex flex-wrap gap-3">
                {["Tamil (Fluent)", "English (Intermediate)", "Sinhala (Basic)"].map((lang) => (
                  <span key={lang} className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-sm font-medium text-primary">
                    {lang}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="bg-secondary/50 backdrop-blur-sm border border-primary/20 p-8 rounded-3xl glow-border">
              <h3 className="text-xl font-bold text-primary mb-4">Core Strengths</h3>
              <ul className="space-y-3">
                {[
                  "Adaptability to new environments",
                  "Analytical problem solving",
                  "Continuous learning mindset",
                  "Team collaboration"
                ].map((strength) => (
                  <li key={strength} className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {strength}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
