import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

const skillIcons = [
  { name: "Java", icon: "☕" },
  { name: "React", icon: "⚛️" },
  { name: "Spring Boot", icon: "🍃" },
  { name: "MySQL", icon: "🗄️" },
  { name: "MongoDB", icon: "🍃" },
  { name: "Web Dev", icon: "🌐" }
];

export default function About() {
  const [ref, isVisible] = useIntersectionObserver();

  const downloadResume = () => {
    alert('Resume download functionality will be implemented soon!');
  };

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded"></div>
        </div>
        
        <div ref={ref} className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Get to know me!</h3>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                I'm a passionate and goal-driven fresher with strong skills in <strong>Full Stack Java Development</strong> 
                and <strong>Web Development</strong>. I have successfully completed internships that allowed me to apply 
                my technical knowledge in real-world scenarios and strengthen my problem-solving abilities.
              </p>
              <p>
                I enjoy building dynamic and responsive web applications, and I'm always eager to learn new technologies 
                and frameworks. My experience includes working with modern tech stacks like React.js, Spring Boot, 
                Node.js, and various databases.
              </p>
              <p>
                I'm currently pursuing my graduation at <strong>Anil Neerukonda Institute of Technology and Sciences</strong> 
                in Visakhapatnam and actively seeking opportunities to contribute to innovative projects and grow as a developer.
              </p>
            </div>
            
            <div className="mt-8">
              <Button
                onClick={downloadResume}
                className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </Button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">My Skills</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {skillIcons.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-gray-50 rounded-lg p-4 text-center hover:bg-primary hover:text-white transition-all duration-300 transform hover:scale-105 cursor-pointer"
                >
                  <div className="text-2xl mb-2">{skill.icon}</div>
                  <span className="font-medium">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
