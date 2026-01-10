import { Users, Trophy, ShieldCheck } from "lucide-react";

const activities = [
  {
    title: "Team Sports",
    description: "Active participation in various sports, fostering a strong sense of teamwork and collective achievement.",
    icon: <Users className="h-7 w-7" />
  },
  {
    title: "Leadership",
    description: "Developing coordination and guidance skills through sports leadership and community initiatives.",
    icon: <Trophy className="h-7 w-7" />
  },
  {
    title: "Discipline",
    description: "Maintaining a consistent training routine that builds resilience and a professional work ethic.",
    icon: <ShieldCheck className="h-7 w-7" />
  }
];

export function Extracurricular() {
  return (
    <section id="extracurricular" className="py-20 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 font-sans">
        <h2 className="text-4xl font-bold mb-16 text-center">Extracurricular <span className="text-primary text-glow">Activities</span></h2>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {activities.map((activity, index) => (
            <div key={index} className="group bg-secondary/20 backdrop-blur-sm border border-primary/20 p-10 rounded-[2rem] hover:border-primary/50 transition-all glow-border hover:-translate-y-2 duration-300">
              <div className="mb-8 bg-primary/10 w-16 h-16 flex items-center justify-center rounded-2xl text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                {activity.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{activity.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {activity.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
