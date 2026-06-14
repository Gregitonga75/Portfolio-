import { useEffect } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Menu, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";


export default function App() {
  // Smooth scroll handler
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariant = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          <div 
            className="font-display font-bold text-xl tracking-tight cursor-pointer"
            onClick={() => scrollTo('hero')}
            data-testid="link-home"
          >
            Gregory<span className="text-primary">.</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <button onClick={() => scrollTo('about')} className="hover:text-primary transition-colors" data-testid="link-about">About</button>
            <button onClick={() => scrollTo('projects')} className="hover:text-primary transition-colors" data-testid="link-projects">Projects</button>
            <Button 
              onClick={() => scrollTo('contact')} 
              variant="outline" 
              className="rounded-full px-6 border-primary/20 hover:bg-primary/5"
              data-testid="btn-contact-nav"
            >
              Get in touch
            </Button>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <section id="hero" className="min-h-[90vh] flex items-center px-6">
          <div className="max-w-5xl mx-auto w-full">
            <motion.div 
              initial="hidden"
              animate="show"
              variants={staggerContainer}
              className="max-w-3xl"
            >
              <motion.div variants={itemVariant} className="flex items-center gap-3 mb-6">
                <div className="h-px w-8 bg-primary"></div>
                <span className="text-primary font-medium tracking-wide uppercase text-sm">Nairobi, Kenya</span>
              </motion.div>
              <motion.h1 
                variants={itemVariant}
                className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-8 text-foreground"
              >
                Building digital <br className="hidden md:block"/> experiences with <br className="hidden md:block"/> <span className="text-primary">craft & clarity.</span>
              </motion.h1>
              <motion.p 
                variants={itemVariant}
                className="text-lg md:text-xl text-muted-foreground mb-12 max-w-xl leading-relaxed"
              >
                I'm Gregory Gitonga, a web developer focused on creating fast, accessible, and beautifully functional applications.
              </motion.p>
              <motion.div variants={itemVariant} className="flex flex-wrap items-center gap-4">
                <Button 
                  size="lg" 
                  className="rounded-full px-8 text-base h-14 bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl shadow-primary/20"
                  onClick={() => scrollTo('projects')}
                  data-testid="btn-view-work"
                >
                  View my work
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <div className="flex items-center gap-2 ml-4">
                  <a href="#" className="p-3 rounded-full hover:bg-muted transition-colors" data-testid="link-github"><Github className="w-5 h-5" /></a>
                  <a href="#" className="p-3 rounded-full hover:bg-muted transition-colors" data-testid="link-linkedin"><Linkedin className="w-5 h-5" /></a>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 px-6 bg-muted/30">
          <div className="max-w-5xl mx-auto">
            <motion.div 
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid md:grid-cols-2 gap-16 items-start"
            >
              <div>
                <motion.h2 variants={itemVariant} className="text-3xl md:text-4xl font-display font-bold mb-6">
                  Rooted in Kenya.<br/>Building for the web.
                </motion.h2>
                <motion.div variants={itemVariant} className="space-y-6 text-muted-foreground leading-relaxed text-lg">
                  <p>
                    I approach development as a craft. It's not just about making things work—it's about how they feel, how they perform, and the problem they solve for the user.
                  </p>
                  <p>
                    Based in the vibrant tech ecosystem of Nairobi, I've had the opportunity to build solutions that range from local e-commerce platforms to complex financial dashboards. My focus is always on clean architecture, intuitive interfaces, and scalable code.
                  </p>
                </motion.div>
              </div>
              <motion.div variants={itemVariant} className="relative">
                <div className="aspect-square md:aspect-[4/5] bg-card border border-border rounded-3xl p-8 shadow-sm flex flex-col justify-between relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div>
                    <h3 className="font-display text-xl font-bold mb-4">Core Stack</h3>
                    <div className="flex flex-wrap gap-2">
                      {["React", "TypeScript", "Node.js", "Next.js", "Tailwind CSS", "PostgreSQL", "Framer Motion"].map(tech => (
                        <span key={tech} className="px-3 py-1 bg-background rounded-full text-sm border border-border/50 text-foreground/80 shadow-sm">{tech}</span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-12">
                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">Currently exploring</p>
                    <p className="text-lg font-display">Web GL & Creative Coding</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-32 px-6 bg-muted/30">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.div variants={itemVariant} className="mb-14">
                <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">My Skills</h2>
                <p className="text-muted-foreground text-lg">Technologies I work with day to day.</p>
              </motion.div>

              <div className="flex flex-col gap-8">
                {[
                  { name: "HTML", percent: 90 },
                  { name: "CSS", percent: 85 },
                  { name: "JavaScript", percent: 80 },
                  { name: "React", percent: 75 },
                  { name: "Tailwind", percent: 70 },
                ].map((skill, idx) => (
                  <motion.div key={skill.name} variants={itemVariant} data-testid={`skill-bar-${idx}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-foreground text-base">{skill.name}</span>
                      <span className="text-sm font-medium text-muted-foreground">{skill.percent}%</span>
                    </div>
                    <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: "#25D366" }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.percent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut", delay: idx * 0.1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Recent Work Section */}
        <section id="projects" className="py-32 px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.div variants={itemVariant} className="mb-14">
                <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Recent Work</h2>
                <p className="text-muted-foreground text-lg">A few sites I've built for real clients.</p>
              </motion.div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  { title: "Restaurant Landing Page", img: "https://picsum.photos/400/250?random=1" },
                  { title: "Photographer Portfolio", img: "https://picsum.photos/400/250?random=2" },
                  { title: "Business Lead Page", img: "https://picsum.photos/400/250?random=3" },
                ].map((item, idx) => (
                  <motion.div
                    key={item.title}
                    variants={itemVariant}
                    className="group bg-card border border-border rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
                    data-testid={`card-recent-${idx}`}
                  >
                    <div className="overflow-hidden">
                      <img
                        src={item.img}
                        alt={item.title}
                        className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-display font-bold text-lg mb-4">{item.title}</h3>
                      <a
                        href="#"
                        className="inline-flex items-center justify-center w-full py-2.5 rounded-xl text-sm font-semibold border border-border hover:bg-[#25D366] hover:text-white hover:border-[#25D366] transition-all duration-200"
                        data-testid={`btn-view-${idx}`}
                      >
                        View Site
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6 bg-muted/50 border-t border-border/50">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2 variants={itemVariant} className="text-4xl md:text-5xl font-display font-bold mb-6">Let's build something together.</motion.h2>
              <motion.p variants={itemVariant} className="text-xl text-muted-foreground mb-12 max-w-xl mx-auto leading-relaxed">
                Whether you have a specific project in mind or just want to chat about web development, I'm always open to new opportunities.
              </motion.p>
              <motion.div variants={itemVariant} className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <a 
                  href="https://wa.me/254757816245" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-[#25D366] hover:bg-[#20bd5a] text-white text-lg font-bold px-8 py-5 rounded-full shadow-xl shadow-[#25D366]/20 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#25D366]/30 transition-all w-full sm:w-auto"
                  data-testid="btn-whatsapp"
                >
                  Chat on WhatsApp
                </a>
                <a 
                  href="mailto:hello@example.com"
                  className="inline-flex items-center justify-center px-8 py-5 rounded-full text-lg font-medium text-foreground hover:bg-card border border-border shadow-sm transition-all w-full sm:w-auto"
                  data-testid="btn-email"
                >
                  <Mail className="w-5 h-5 mr-3 opacity-70" />
                  Send an Email
                </a>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border text-center text-muted-foreground text-sm flex flex-col md:flex-row items-center justify-between max-w-5xl mx-auto">
        <p>© {new Date().getFullYear()} Gregory Gitonga. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Designed & Built in Nairobi.</p>
      </footer>
    </div>
  );
}