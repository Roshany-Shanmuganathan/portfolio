import { Star } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    name: "Thomas",
    role: "Full Stack Developer",
    content: "Working with Roshany was a great experience. Her dedication to learning and problem-solving is remarkable.",
    avatar: "/hero.png", // Using the hero image for now
    rating: 5
  },
  {
    name: "Arlo",
    role: "Senior UI Designer",
    content: "Roshany has a keen eye for design and detail. She's a quick learner and very professional.",
    avatar: "/hero.png",
    rating: 5
  },
  {
    name: "Alex",
    role: "Project Manager",
    content: "Highly motivated and adaptable. Roshany consistently delivers quality work on time.",
    avatar: "/hero.png",
    rating: 5
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 font-sans">
        <h2 className="text-4xl font-bold mb-16 text-center">Testimonials</h2>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t, index) => (
            <div key={index} className="group relative bg-secondary/30 backdrop-blur-sm border border-primary/20 p-8 rounded-3xl hover:border-primary/50 transition-all glow-border text-center flex flex-col items-center">
              <div className="relative w-20 h-20 mb-6">
                <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl group-hover:bg-primary/40 transition-all" />
                <div className="relative w-full h-full rounded-full border-2 border-primary overflow-hidden">
                  <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                </div>
              </div>
              
              <div className="flex gap-1 mb-4 text-primary">
                {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              
              <h3 className="text-xl font-bold mb-1">{t.name}</h3>
              <p className="text-primary text-sm font-medium mb-4">{t.role}</p>
              
              <p className="text-muted-foreground italic leading-relaxed">
                "{t.content}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
