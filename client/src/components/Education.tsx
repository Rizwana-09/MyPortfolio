import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

export default function Education() {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <section id="education" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Education</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            My academic background and qualifications
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-primary to-accent rounded-xl shadow-xl p-8 text-white"
          >
            <div className="flex flex-col md:flex-row items-start justify-between">
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">{portfolioData.education.degree}</h3>
                <p className="text-xl mb-4 opacity-90">{portfolioData.education.field}</p>
                <p className="text-lg font-medium mb-2">{portfolioData.education.institution}</p>
                <p className="opacity-80 mb-4">{portfolioData.education.location}</p>
                
                <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                  <h4 className="font-semibold mb-2">Key Subjects:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm opacity-90">
                    {portfolioData.education.subjects.map((subject) => (
                      <div key={subject}>• {subject}</div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="mt-6 md:mt-0 md:ml-8 text-center">
                <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                  <div className="text-3xl font-bold mb-2">{portfolioData.education.period}</div>
                  <div className="text-sm opacity-80">Duration</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm mt-4">
                  <div className="text-2xl font-bold mb-2">{portfolioData.education.status}</div>
                  <div className="text-sm opacity-80">Current Status</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
