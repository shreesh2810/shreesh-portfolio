import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Calendar, MapPin } from "lucide-react";

const Experience = () => {
  return (
    <section id="experience" className="py-16 px-4 sm:px-6 lg:px-8 bg-rich-charcoal">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Gaining hands-on experience in enterprise-level cloud security solutions 
            and compliance frameworks.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-primary hidden md:block"></div>
          
          <Card className="glass-card hover:glow-effect smooth-transition relative">
            <div className="absolute -left-4 top-8 w-8 h-8 bg-gradient-primary rounded-full border-4 border-background hidden md:block"></div>
            
            <CardContent className="p-6 lg:p-8">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                <div className="mb-4 md:mb-0">
                  <h3 className="text-2xl font-bold text-foreground mb-2 flex items-center gap-3">
                    <Building2 className="w-6 h-6 text-electric-blue" />
                    Project Intern - Cloud Security
                  </h3>
                  <p className="text-electric-blue font-semibold text-lg">Wipro</p>
                  <div className="flex flex-wrap items-center gap-4 mt-2 text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      June 2025 - July 2025
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      Bengaluru, Karnataka
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-lg mb-3 text-electric-blue">Key Responsibilities</h4>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-electric-blue rounded-full mt-2 flex-shrink-0"></div>
                      <span>Working on Azure Cloud Security posture management, focusing on compliance with CIS and NIST benchmarks</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-electric-blue rounded-full mt-2 flex-shrink-0"></div>
                      <span>Integrated and customized the Azure Security Dashboard, implementing real-time API logging, threat detection, and automated compliance scoring</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-electric-blue rounded-full mt-2 flex-shrink-0"></div>
                      <span>Analyzed vulnerabilities in Azure infrastructure and contributed to strengthening access control and monitoring configurations</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-lg mb-3 text-electric-blue">Technologies & Skills Applied</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {[
                      { name: "Azure Cloud Security", context: "Enterprise Implementation" },
                      { name: "CIS Benchmarks", context: "Compliance Framework" },
                      { name: "NIST Framework", context: "Security Standards" },
                      { name: "API Integration", context: "Real-time Logging" },
                      { name: "Threat Detection", context: "Automated Monitoring" },
                      { name: "Security Dashboard", context: "Custom Development" }
                    ].map((item) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        viewport={{ once: true }}
                        className="bg-gradient-subtle rounded-lg p-3 border border-border/20 hover:border-electric-blue/30 transition-colors"
                      >
                        <div className="font-medium text-sm text-secondary">{item.name}</div>
                        <div className="text-xs text-muted-foreground mt-1">{item.context}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;