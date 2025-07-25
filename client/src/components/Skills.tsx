import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

interface SkillBarProps {
  name: string;
  level: number;
  delay?: number;
}

function SkillBar({ name, level, delay = 0 }: SkillBarProps) {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between text-sm mb-2">
        <span className="font-medium text-gray-700">{name}</span>
        <span className="text-gray-500">{level}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <motion.div
          initial={{ width: 0 }}
          animate={isVisible ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 2, delay }}
          className="skill-bar bg-primary h-2 rounded-full"
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Technical Skills</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Here are the technologies and tools I work with to bring ideas to life
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Programming Languages */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Programming Languages</h3>
            <div className="space-y-4">
              {portfolioData.skills.programming.map((skill, index) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={index * 0.2}
                />
              ))}
            </div>
          </div>
          
          {/* Frameworks & Technologies */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Frameworks & Technologies</h3>
            <div className="space-y-4">
              {portfolioData.skills.frameworks.map((skill, index) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={index * 0.2}
                />
              ))}
            </div>
          </div>
          
          {/* Databases */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Databases</h3>
            <div className="space-y-4">
              {portfolioData.skills.databases.map((skill, index) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={index * 0.2}
                />
              ))}
            </div>
          </div>
          
          {/* Core Subjects */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Core Subjects</h3>
            <div className="space-y-4">
              {portfolioData.skills.core.map((skill, index) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={index * 0.2}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
