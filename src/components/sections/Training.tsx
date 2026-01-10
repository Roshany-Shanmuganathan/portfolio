import { Award } from "lucide-react";

export function Training() {
  const trainingData = [
    {
      title: "Uki Coding School",
      subtitle: "Full Stack Web Development",
      description: "Intensive program focusing on modern web technologies, collaborative development, and building production-ready applications.",
      status: "Ongoing"
    },
    {
      title: "Royal Academy",
      subtitle: "Diploma in English",
      description: "Developing professional communication skills and linguistic proficiency for a global professional environment.",
      status: "Ongoing"
    }
  ];

  return (
    <section id="training" className="py-20 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 font-sans">
        <h2 className="text-4xl font-bold mb-16 text-center">Training & <span className="text-primary text-glow">Certifications</span></h2>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {trainingData.map((item, index) => (
            <div key={index} className="group relative bg-secondary/30 backdrop-blur-sm border border-primary/20 p-8 rounded-3xl hover:border-primary/50 transition-all glow-border overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <span className="text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                  {item.status}
                </span>
              </div>
              
              <div className="bg-primary/10 p-4 rounded-2xl w-fit mb-6 text-primary">
                <Award size={28} />
              </div>
              
              <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
              <h4 className="text-lg font-semibold text-primary/80 mb-4">{item.subtitle}</h4>
              <p className="text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
