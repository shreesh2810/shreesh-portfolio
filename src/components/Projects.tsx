import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Eye, HardHat, Image } from "lucide-react";
import { CometCard } from "@/components/ui/comet-card";

const Projects = () => {
  const projects = [
    {
      title: "Automatic Motorcyclist Helmet Rule Violation Detection and Warning System",
      description: "An AI-powered system using YOLOv8 for real-time detection of motorcyclist helmet rule violations. The system achieves 94% accuracy in detecting violations and provides automated warning capabilities.",
      icon: <HardHat className="w-6 h-6" />,
      technologies: [
        "YOLOv8",
        "Computer Vision",
        "Python",
        "Machine Learning",
        "Real-time Detection",
        "Data Augmentation",
        "Edge Computing"
      ],
      achievements: [
        "Developed AI-powered system for real-time helmet violation detection",
        "Trained model on custom dataset with diverse scenarios including Helmet-Valid, Helmet-on-Hand, No-Helmet, No-Helmet-on-Passenger, Scarf, and Turban cases",
        "Achieved 94% accuracy after optimizing the model through hyperparameter tuning, data augmentation, and fine-tuning on edge cases",
        "Deployed model for real-world testing, validating its effectiveness in varied lighting and traffic conditions"
      ],
      gradient: "from-orange-500 to-red-600"
    },
    {
      title: "PixelSage - AI-Powered Professional Image Editor",
      description: "A comprehensive full-stack image editing platform leveraging AI for natural language and voice-based editing. Features advanced filters, batch processing, and smart presets with real-time WebSocket collaboration.",
      icon: <Image className="w-6 h-6" />,
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "Next.js",
        "FastAPI",
        "Git",
        "GitHub",
        "Postman",
        "Python",
        "NLP",
        "Machine Learning",
        "Ensemble Methods"
      ],
      achievements: [
        "Developed full-stack image editing platform with AI-powered natural language and voice-based editing",
        "Integrated Ollama (local LLM) and Google Gemini (cloud AI) for hybrid intelligence and real-time image analysis",
        "Built Photoshop-style layer system with advanced filters, batch processing, and smart presets",
        "Designed responsive React 18 frontend with real-time WebSocket communication and FastAPI backend",
        "Implemented efficient image processing with Pillow and optimized system for smooth UX and accessibility"
      ],
      gradient: "from-blue-500 to-purple-600"
    }
  ];

  return (
    <section id="projects" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="heading-secondary mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="body-large max-w-3xl mx-auto">
            Showcasing innovative solutions that combine AI/ML technologies with practical applications
          </p>
        </motion.div>

        {/* Consistent Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <CometCard>
                <Card className="glass-card-enhanced card-hover-glow h-full group cursor-pointer overflow-hidden">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <motion.div 
                          className={`p-3 rounded-lg bg-gradient-to-r ${project.gradient} shadow-elegant`}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          {project.icon}
                        </motion.div>
                        <div className="flex-1">
                          <CardTitle className="heading-tertiary group-hover:text-cyber-cyan smooth-transition">
                            {project.title}
                          </CardTitle>
                          <p className="body-small mt-1">
                            {index === 0 ? "Lead AI Engineer" : "Full-Stack Developer"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <p className="body-text">
                      {project.description}
                    </p>

                    <div>
                      <h4 className="font-semibold text-cyber-cyan mb-3">Key Achievements</h4>
                      <ul className="space-y-2">
                        {project.achievements.map((achievement, i) => (
                          <motion.li 
                            key={i} 
                            className="flex items-start gap-2 body-small"
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            viewport={{ once: true }}
                          >
                            <div className="w-1.5 h-1.5 bg-cyber-cyan rounded-full mt-2 flex-shrink-0"></div>
                            <span>{achievement}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-cyber-cyan mb-3">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, i) => (
                          <motion.div
                            key={tech}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.05 }}
                            viewport={{ once: true }}
                          >
                            <Badge variant="secondary" className="glass-card text-xs hover:bg-cyber-cyan/20 transition-colors">
                              {tech}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                      <motion.button 
                        className="btn-primary-enhanced flex-1 text-sm py-2"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Github className="w-4 h-4 mr-2" />
                        View Code
                      </motion.button>
                      <motion.button 
                        className="btn-secondary-enhanced text-sm py-2 px-4"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </motion.button>
                    </div>
                  </CardContent>
                </Card>
              </CometCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;