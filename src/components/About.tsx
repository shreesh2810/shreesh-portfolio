import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, MapPin, Calendar } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="heading-secondary mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="body-large max-w-3xl mx-auto">
            A passionate software engineer crafting intelligent solutions at the intersection 
            of artificial intelligence, data science, and cloud security.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.p 
              className="body-text"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              I'm a passionate Computer Engineering student at Thapar Institute of Engineering and Technology, 
              driven by the challenge of building intelligent, scalable solutions that leverage cutting-edge 
              technology. My journey in tech has led me to specialize in AI/ML applications, data science, 
              cloud security, and modern web development.
            </motion.p>
            
            <motion.p 
              className="body-text"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Currently gaining hands-on experience as a Project Intern at Wipro, Bengaluru, where I'm 
              working on Azure Cloud Security posture management and compliance frameworks. I enjoy 
              tackling complex problems that combine innovation with real-world impact.
            </motion.p>

            <motion.p 
              className="body-text"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              I'm actively seeking opportunities where I can contribute to meaningful projects, 
              collaborate with talented teams, and continue growing my expertise in AI/ML technologies, 
              data science, and cloud security.
            </motion.p>

            <motion.div 
              className="flex flex-wrap gap-4 pt-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
            >
              {["Problem Solving", "Team Leadership", "Innovation", "Continuous Learning"].map((trait, i) => (
                <motion.span 
                  key={trait}
                  className="px-4 py-2 glass-card-enhanced text-sm font-medium text-cyber-cyan hover:bg-cyber-cyan/10 transition-colors cursor-default"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.8 + i * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -2 }}
                >
                  {trait}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="glass-card-enhanced card-hover-glow">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <motion.div 
                      className="p-3 bg-gradient-primary rounded-lg"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <GraduationCap className="w-6 h-6 text-primary-foreground" />
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="heading-tertiary mb-2">Education</h3>
                      <p className="body-text font-medium">
                        Bachelor of Technology - Computer Engineering
                      </p>
                      <p className="body-small">
                        Thapar Institute of Engineering and Technology
                      </p>
                      <div className="flex items-center gap-4 mt-2 body-small">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          Sep 2022 - Present
                        </span>
                        <span>CGPA: 7.09</span>
                        <span>Patiala, Punjab</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <Card className="glass-card-enhanced card-hover-glow">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <motion.div 
                      className="p-3 bg-gradient-secondary rounded-lg"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <MapPin className="w-6 h-6 text-primary-foreground" />
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="heading-tertiary mb-2">High School</h3>
                      <p className="body-text font-medium">
                        Aadharshila Vidya Mandir
                      </p>
                      <p className="body-small">
                        Central Board of Secondary Education
                      </p>
                      <div className="flex items-center gap-4 mt-2 body-small">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          Apr 2008 - Jul 2022
                        </span>
                        <span>Class 12th: 93%</span>
                        <span>Bilaspur, Chhattisgarh</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;