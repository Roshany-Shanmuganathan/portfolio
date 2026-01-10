import { GraduationCap, Calendar } from "lucide-react";

export function Education() {
  const education = [
    {
      title: "G.C.E. Advanced Level",
      year: "2017 - 2019",
      description: "Successfully completed in the Commerce stream with focus on business and accounting fundamentals.",
      status: "Completed"
    },
    {
      title: "G.C.E. Ordinary Level",
      year: "2016",
      description: "Achieved successful results across all subjects, setting the foundation for higher studies.",
      status: "Completed"
    }
  ];

  return (
    <section id="education" className="py-20 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold mb-16 text-center">Education</h2>
        
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-primary/30 -translate-x-1/2 hidden md:block" />
          
          <div className="space-y-12">
            {education.map((item, index) => (
              <div key={index} className={`relative flex flex-col md:flex-row gap-8 items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                {/* Node */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-primary glow-cyan -translate-x-1/2 z-10 hidden md:block" />
                
                {/* Content */}
                <div className="w-full md:w-1/2 bg-secondary/50 backdrop-blur-sm border border-primary/20 p-8 rounded-2xl hover:border-primary/50 transition-all glow-border">
                  <div className="flex items-center gap-3 text-primary mb-3">
                    <GraduationCap size={20} />
                    <span className="text-sm font-medium uppercase tracking-wider">{item.year}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
                
                {/* Spacer for empty side */}
                <div className="hidden md:block w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
