"use client";

import ScrollFrames from "./components/ScrollVideo";
import Section from "./components/Section";

export default function Home() {
  return (
    <ScrollFrames 
      frameCount={80} 
      framePath="/images/Cinematic_tracking_shot_202509212234" 
      frameExtension="jpg"
    >
      <main className="text-white">
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center">
          <div className="text-center px-6">
            <p className="text-sm uppercase tracking-[0.4em] text-white/80 mb-8 animate-fade-in">
              Creative Developer
            </p>
            <h1 className="text-8xl md:text-[12rem] font-thin tracking-tighter mb-6 animate-fade-in leading-none">
              JOHN
              <span className="block">DOE</span>
            </h1>
            <p className="text-base text-white/60 max-w-xs mx-auto animate-fade-in-delay tracking-wide font-light">
              Building digital experiences that inspire
            </p>
            <div className="mt-24 animate-bounce">
              <svg className="w-5 h-5 mx-auto text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="min-h-screen flex items-center py-32 px-8 md:px-16">
          <div className="max-w-6xl mx-auto w-full">
            <Section>
              <p className="text-xs uppercase tracking-[0.4em] text-white/50 mb-12">01 — About</p>
            </Section>
            <div className="grid md:grid-cols-2 gap-16 items-start">
              <Section delay={100}>
                <h2 className="text-6xl md:text-7xl font-thin leading-tight">
                  I create
                  <em className="font-light"> meaningful</em>
                  <br />digital products
                </h2>
              </Section>
              <div className="space-y-8 md:pt-8">
                <Section delay={200}>
                  <p className="text-lg text-white/80 font-light leading-relaxed">
                    A passionate developer focused on crafting clean, user-friendly experiences. 
                    I build scalable solutions using modern technologies.
                  </p>
                </Section>
                <Section delay={300}>
                  <div className="flex gap-16 pt-8">
                    <div>
                      <div className="text-5xl font-thin">5+</div>
                      <div className="text-xs uppercase tracking-widest text-white/50 mt-2">Years</div>
                    </div>
                    <div>
                      <div className="text-5xl font-thin">50+</div>
                      <div className="text-xs uppercase tracking-widest text-white/50 mt-2">Projects</div>
                    </div>
                    <div>
                      <div className="text-5xl font-thin">30+</div>
                      <div className="text-xs uppercase tracking-widest text-white/50 mt-2">Clients</div>
                    </div>
                  </div>
                </Section>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="min-h-screen flex items-center py-32 px-8 md:px-16">
          <div className="max-w-6xl mx-auto w-full">
            <Section>
              <p className="text-xs uppercase tracking-[0.4em] text-white/50 mb-12">02 — Skills</p>
            </Section>
            <Section delay={100}>
              <h2 className="text-5xl md:text-6xl font-thin mb-20">Technologies I work with</h2>
            </Section>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-12">
              {[
                "React / Next.js",
                "TypeScript",
                "Node.js",
                "UI/UX Design",
                "Three.js",
                "Tailwind CSS",
              ].map((skill, index) => (
                <Section key={skill} delay={index * 80}>
                  <div className="group">
                    <h3 className="text-2xl md:text-3xl font-light text-white/90 group-hover:text-white transition-colors">
                      {skill}
                    </h3>
                    <div className="w-0 group-hover:w-full h-[1px] bg-white/50 mt-4 transition-all duration-500"></div>
                  </div>
                </Section>
              ))}
            </div>
          </div>
        </section>

        {/* Work Section */}
        <section className="min-h-screen py-32 px-8 md:px-16">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-20">
              <div>
                <Section>
                  <p className="text-xs uppercase tracking-[0.4em] text-white/50 mb-12">03 — Work</p>
                </Section>
                <Section delay={100}>
                  <h2 className="text-5xl md:text-6xl font-thin">Selected projects</h2>
                </Section>
              </div>
              <Section delay={100}>
                <a href="#" className="hidden md:block text-sm text-white/40 hover:text-white border-b border-white/30 pb-1 transition-colors">
                  View all work →
                </a>
              </Section>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {[
                { 
                  title: "E-Commerce Platform", 
                  category: "Web Design & Development",
                  year: "2025",
                  description: "Modern shopping experience with seamless checkout"
                },
                { 
                  title: "Banking App", 
                  category: "Mobile App Design",
                  year: "2025",
                  description: "Secure financial management for iOS and Android"
                },
                { 
                  title: "Agency Website", 
                  category: "Brand & Web",
                  year: "2024",
                  description: "Award-winning portfolio with stunning animations"
                },
                { 
                  title: "SaaS Dashboard", 
                  category: "Product Design",
                  year: "2024",
                  description: "Analytics platform with real-time data visualization"
                },
              ].map((project, index) => (
                <Section key={project.title} delay={index * 120}>
                  <a 
                    href="#" 
                    className="group block relative overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-500 h-[400px]"
                  >
                    {/* Number Badge */}
                    <div className="absolute top-6 left-6 z-10 w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-xs text-white/50">
                      0{index + 1}
                    </div>
                    
                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 via-black/60 to-transparent">
                      <p className="text-xs uppercase tracking-widest text-white/50 mb-3">{project.category}</p>
                      <h3 className="text-3xl md:text-4xl font-thin mb-3 group-hover:translate-x-2 transition-transform duration-500">
                        {project.title}
                      </h3>
                      <p className="text-sm text-white/60 font-light mb-4 leading-relaxed">
                        {project.description}
                      </p>
                      <div className="flex items-center justify-between pt-4 border-t border-white/10">
                        <span className="text-xs text-white/40">{project.year}</span>
                        <div className="flex items-center gap-2 text-xs text-white/50 group-hover:text-white transition-colors">
                          View project
                          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-all duration-500"></div>
                  </a>
                </Section>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="min-h-screen flex items-center justify-center py-32 px-8">
          <div className="text-center max-w-4xl">
            <Section>
              <p className="text-xs uppercase tracking-[0.4em] text-white/50 mb-12">04 — Contact</p>
            </Section>
            <Section delay={100}>
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-thin leading-tight mb-12">
                Let&apos;s work
                <em className="font-light"> together</em>
              </h2>
            </Section>
            <Section delay={200}>
              <a
                href="mailto:hello@example.com"
                className="inline-block text-lg border-b border-white/30 pb-2 hover:border-white transition-colors"
              >
                hello@example.com
              </a>
            </Section>
            <Section delay={300}>
              <div className="flex justify-center gap-8 mt-20">
                {["Tw", "Li", "Gh", "Dr"].map((social, i) => (
                  <a
                    key={social}
                    href="#"
                    className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-sm text-white/50 hover:text-white hover:border-white/50 transition-all"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </Section>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-8 border-t border-white/10">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <p className="text-xs text-white/30">© 2026</p>
            <p className="text-xs text-white/30">Made with passion</p>
          </div>
        </footer>
      </main>
    </ScrollFrames>
  );
}
