import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CometCard } from "@/components/ui/comet-card";
import { 
  Code, 
  Database, 
  Cloud, 
  Smartphone, 
  Globe, 
  Brain,
  Shield,
  GitBranch
} from "lucide-react";
import { TextScroll } from "@/components/ui/text-scroll";

const Skills = () => {
  const skillCategories = [
    {
      title: "AI/ML & Data Science",
      icon: <Brain className="w-6 h-6" />,
      skills: ["TensorFlow", "PyTorch", "Scikit-learn", "Computer Vision", "NLP", "Deep Learning", "YOLOv8", "Keras", "Transformers"],
      gradient: "from-pink-500 to-rose-500",
      description: "Machine learning and artificial intelligence systems"
    },
    {
      title: "Programming Languages",
      icon: <Code className="w-6 h-6" />,
      skills: ["Python", "JavaScript (ES6+)", "TypeScript", "C++", "C", "Kotlin", "SQL", "R"],
      gradient: "from-blue-500 to-cyan-500",
      description: "Core programming languages with strong proficiency"
    },
    {
      title: "Web & Software Development",
      icon: <Globe className="w-6 h-6" />,
      skills: ["React.js", "Node.js", "Next.js", "FastAPI", "Express.js", "Git", "GitHub", "Postman"],
      gradient: "from-green-500 to-emerald-500",
      description: "Full-stack development and modern web technologies"
    },
    {
      title: "Cloud Platforms & Security",
      icon: <Cloud className="w-6 h-6" />,
      skills: ["Microsoft Azure", "Azure Cloud Security", "Azure Resource Management", "CIS Benchmarks", "NIST Framework"],
      gradient: "from-orange-500 to-red-500",
      description: "Enterprise cloud security and compliance"
    },
    {
      title: "Databases & Storage",
      icon: <Database className="w-6 h-6" />,
      skills: ["PostgreSQL", "MySQL", "MongoDB", "Oracle SQL"],
      gradient: "from-purple-500 to-violet-500",
      description: "Relational and NoSQL database management"
    },
    {
      title: "IoT & Embedded Systems",
      icon: <GitBranch className="w-6 h-6" />,
      skills: ["Raspberry Pi", "Arduino", "Jetson Nano", "Edge Computing"],
      gradient: "from-indigo-500 to-blue-500",
      description: "Hardware integration and edge computing"
    }
  ];

  return (
    <section id="skills" className="py-16 px-4 sm:px-6 lg:px-8 bg-rich-charcoal">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="heading-secondary mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="body-large max-w-3xl mx-auto mb-6">
            My expertise spans across multiple domains, from AI/ML and data science to full-stack development and cloud security
          </p>
          <div className="max-w-2xl mx-auto">
            <TextScroll 
              text="TensorFlow • PyTorch • Data Science • YOLOv8 • Python • React • FastAPI • Node.js • Azure • PostgreSQL"
              className="body-small font-medium"
              default_velocity={2}
            />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <CometCard>
                <Card className="glass-card-enhanced card-hover-glow h-full group">
                  <CardHeader className="pb-4">
                    <div className="flex items-center space-x-3">
                      <motion.div 
                        className={`p-3 rounded-lg bg-gradient-to-r ${category.gradient}`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        {category.icon}
                      </motion.div>
                      <CardTitle className="heading-tertiary group-hover:text-cyber-cyan smooth-transition">
                        {category.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <p className="body-small text-muted-foreground mb-4">{category.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, i) => (
                        <motion.span
                          key={skill}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.05, duration: 0.3 }}
                          viewport={{ once: true }}
                          whileHover={{ scale: 1.05, y: -2 }}
                          className="px-3 py-2 bg-gradient-subtle rounded-lg text-xs font-medium text-secondary hover:bg-cyber-cyan/10 hover:text-cyber-cyan transition-all duration-200 cursor-default border border-border/20 hover:border-cyber-cyan/30"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </CometCard>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <CometCard>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-center text-2xl font-bold">
                  <span className="gradient-text">Position of Responsibility</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="max-w-4xl mx-auto">
                  <h3 className="text-xl font-semibold mb-2 text-electric-blue">
                    Overall Event Coordinator at Music and Dramatics Society, TIET
                  </h3>
                  <p className="text-muted-foreground mb-4">September 2023 - May 2025</p>
                  <ul className="text-left space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-electric-blue rounded-full mt-2 flex-shrink-0"></div>
                      <span>Organized various large-scale events, with over 3000 footfall ensuring smooth execution and high attendee satisfaction</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-electric-blue rounded-full mt-2 flex-shrink-0"></div>
                      <span>Implemented publicity strategies to effectively communicate event details and benefits to the target audience</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </CometCard>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;