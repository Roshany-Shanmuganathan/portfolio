import { Layout, ShieldCheck, Cpu, Code2 } from "lucide-react";

const skills = [
  {
    title: "UI Design",
    description: "Creating clean, modern user interfaces with a focus on experience and aesthetics.",
    icon: <Layout className="w-8 h-8" />
  },
  {
    title: "Frontend Development",
    description: "Building responsive, high-performance web applications using modern technologies.",
    icon: <Code2 className="w-8 h-8" />
  },
  {
    title: "Backend Development",
    description: "Developing robust server-side logic and efficient database architectures.",
    icon: <Cpu className="w-8 h-8" />
  },
  {
    title: "Testing & QA",
    description: "Ensuring code quality and reliability through comprehensive testing strategies.",
    icon: <ShieldCheck className="w-8 h-8" />
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold mb-16 text-center">Services</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {skills.map((skill, index) => (
            <div 
              key={index} 
              className="group bg-primary p-10 rounded-3xl transition-all hover:scale-[1.02] duration-300 shadow-[0_0_30px_rgba(0,245,255,0.2)]"
            >
              <div className="text-primary-foreground mb-6 bg-black/10 w-fit p-4 rounded-2xl">
                {skill.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary-foreground">{skill.title}</h3>
              <p className="text-primary-foreground/80 text-lg leading-relaxed">
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
