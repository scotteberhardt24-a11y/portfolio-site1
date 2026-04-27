"use client";
import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Code2, Database, ShieldCheck, Zap, Bot, Layers, Rocket, ExternalLink, Coins, Star, TrendingUp, Users, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const projects = [
  {
    icon: ShieldCheck,
    title: "Veritas Trust Platform",
    tag: "Full-Stack Trust System",
    description: "A custom-built trust, verification, scoring, and secure transaction platform designed for real-world accountability between users, workers, and clients.",
    points: ["Built from scratch", "Secure user flows", "Scalable backend", "Modern dashboard UI"],
    link: "https://www.veritas-truscore.com",
    imageTitle: "Veritas Dashboard",
    imageStats: ["TrustScore", "Escrow Vault", "Verified Jobs"],
    image: "/images/veritas-badges.png",
  },
  {
    icon: Coins,
    title: "Apex Arbitrage",
    tag: "Bot Rental + DeFi Dashboard",
    description:"A flash-loan and arbitrage bot-rental platform with a polished dashboard for bot access, rental workflows, automation visibility, and DeFi-focused user controls.",
    points: ["Bot rental system", "Flash loan workflows", "Premium dashboard", "DeFi automation concept"],
    link: "https://apex-arbitrage-copy-2552c0b7.base44.app/",
    imageTitle: "Apex Bot Console",
    imageStats: ["Bot Rentals", "Flash Loans", "Live Routes"],
    image: "/images/apex-dashboard.png",
  },
  {
    icon: Bot,
    title: "Flash Loan Arbitrage Systems",
    tag: "DeFi Automation",
    description:"Custom automation frameworks for blockchain-based arbitrage logic, smart contract interaction, and real-time execution workflows.",
    points: ["Smart contract tooling", "Real-time logic", "Node.js automation", "Hardhat / Remix workflow"],
    imageTitle: "Execution Monitor",
    imageStats: ["Routes", "Signals", "Logs"],
  },
  {
    icon: Layers,
    title: "SaaS & Dashboard Builds",
    tag: "React / Next.js Apps",
    description: "Production-ready web apps, admin dashboards, APIs, and database-backed systems built for founders and businesses that need reliable software.",
    points: ["React / Next.js", "Node APIs", "Supabase", "Vercel / Railway deploys"],
    imageTitle: "SaaS Admin UI",
    imageStats: ["Users", "Revenue", "Activity"],
  },
];

const stack = [
  "React",
  "Next.js",
  "Node.js",
  "Supabase",
  "PostgreSQL",
  "Vercel",
  "Railway",
  "Hardhat",
  "Remix",
  "Expo",
  "Smart Contracts",
  "Flash Loans",
  "DeFi Dashboards",
  "Bot Rental Systems",
  "APIs",
];

const mockups = [
  {
    title: "Founder SaaS Landing Page",
    text: "Clean, premium one-page product site designed to convert visitors into leads.",
  },
  {
    title: "Admin Dashboard UI",
    text: "Modern control panel with cards, metrics, user management, and action tracking.",
  },
  {
    title: "Apex Arbitrage Dashboard",
    text: "Premium bot-rental dashboard concept for flash-loan automation, rental status, execution signals, and user control.",
  },
];

const metrics = [
  { icon: CheckCircle2, label: "Systems Built", value: "12+", note: "Demo metric" },
  { icon: TrendingUp, label: "Project Speed", value: "3x", note: "Fast MVP workflows" },
  { icon: Users, label: "Client-Ready Screens", value: "40+", note: "UI sections & flows" },
  { icon: ShieldCheck, label: "Security-First Builds", value: "100%", 
    note: "Architecture mindset" },
];

const testimonials = [
  {
    quote: "Scott thinks like a product builder, not just a coder. The build felt clean, fast, and ready to scale.",
    name: "Sample Client",
    role: "Startup Founder",
  },
  {
    quote: "He turned a rough idea into a structured dashboard with real business logic behind it.",
    name: "Sample Client",
    role: "SaaS Operator",
  },
  {
    quote: "The strongest part was the speed. Clear communication, fast execution, and no template feel.",
    name: "Sample Client",
    role: "Automation Client",
  },
];

export default function PortfolioSite() {
  const [activeProject, setActiveProject] = React.useState(null);
  const { scrollYProgress } = useScroll();
  const glowY = useTransform(scrollYProgress, [0, 1], [0, -220]);

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      <motion.div style={{ y: glowY }} className="absolute inset-0 opacity-30">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-blue-600 blur-3xl" />
        <div className="absolute top-40 right-0 h-96 w-96 rounded-full bg-amber-500 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-cyan-500 blur-3xl" />
      </motion.div>

      <motion.header initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-amber-400 shadow-lg shadow-blue-950/50">
            <Code2 className="h-6 w-6 text-white" />
          </div>
          <div>
            <p className="text-lg font-bold tracking-tight">Scott Eberhardt</p>
            <p className="text-xs text-slate-400">Full-Stack Systems Builder</p>
          </div>
        </div>
        <Button className="rounded-2xl bg-white text-slate-950 hover:bg-slate-200">
          Hire Me <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </motion.header>

      <main className="relative z-10">
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="mb-6 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 backdrop-blur">
              Built from scratch. No templates. Real systems.
            </div>
            <h1 className="max-w-4xl text-5xl font-black leading-tight tracking-tight md:text-7xl">
              I build software that works under pressure.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Custom web apps, SaaS platforms, dashboards, blockchain tools, bot-rental platforms, and automation systems built with React, Next.js, Node.js, Supabase, Vercel, Railway, Hardhat, Remix, and Expo.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button size="lg" className="rounded-2xl bg-blue-500 px-7 hover:bg-blue-400">
                View Projects <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-2xl border-white/20 bg-white/5 px-7 text-white hover:bg-white/10">
                See UI Mockups
              </Button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }}>
            <Card className="rounded-[2rem] border-white/10 bg-white/10 shadow-2xl shadow-blue-950/40 backdrop-blur-xl">
              <CardContent className="p-5">
                <div className="rounded-[1.5rem] bg-slate-950/80 p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-400">System Status</p>
                      <p className="text-2xl font-bold text-white">Production Ready</p>
                    </div>
                    <div className="rounded-full bg-emerald-500/20 px-3 py-1 text-sm text-emerald-300">Live</div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {[
                      ["API Health", "99.9%"],
                      ["Database", "Secure"],
                      ["DeFi UI", "Apex"],
                      ["Backend", "Node.js"],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-sm text-slate-400">{label}</p>
                        <p className="mt-2 text-2xl font-bold text-white">{value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 rounded-2xl border border-blue-400/20 bg-blue-500/10 p-4">
                    <p className="text-sm font-semibold text-blue-200">Build Approach</p>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      Blank terminal → clean architecture → secure backend → scalable deployment.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        <motion.section initial={{ opacity: 0, y: 40 }} whileInView={{ 
opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ 
duration: 0.7 }} className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase 
tracking-[0.2em] text-amber-300">Portfolio</p>
              <h2 className="mt-3 text-4xl font-black 
tracking-tight">Featured builds</h2>
            </div>
            <Rocket className="hidden h-10 w-10 text-blue-300 md:block" />
          </div>
          <div className="grid gap-6 lg:grid-cols-4">
            {projects.map((project) => {
              const Icon = project.icon;
              return (
                <motion.div key={project.title} whileHover={{ y: -8, 
scale: 1.03 }} onClick={() => setActiveProject(project)} 
className="cursor-pointer" transition={{ type: "spring", stiffness: 260, 
damping: 20 }}>
                  <Card className="h-full rounded-[2rem] border-white/10 
bg-white/10 backdrop-blur-xl transition hover:bg-white/[0.13]">
                  <CardContent className="p-7">
                    <div className="mb-5 overflow-hidden rounded-3xl 
border border-white/10 bg-slate-950/80 p-3">
                      {project.image && (
                        <motion.img
                          src={project.image}
                          alt={project.title}
                          initial={{ opacity: 0, scale: 0.96 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5 }}
                          className="mb-3 w-full rounded-2xl border 
border-white/10"
                        />
                      )}
                      <div className="mb-3 flex items-center 
justify-between">
                        <div className="flex gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full 
bg-red-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full 
bg-amber-300/80" />
                          <span className="h-2.5 w-2.5 rounded-full 
bg-emerald-400/80" />
                        </div>
                        <span className="text-[10px] uppercase 
tracking-[0.2em] text-slate-500">Live UI</span>
                      </div>
                      <div className="rounded-2xl bg-gradient-to-br 
from-blue-500/25 via-cyan-400/10 to-amber-400/20 p-4">
                        <div className="mb-4 flex items-center gap-3">
                          <div className="flex h-12 w-12 items-center 
justify-center rounded-2xl bg-white/10">
                            <Icon className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <p className="text-sm font-bold 
text-white">{project.imageTitle}</p>
                            <p className="text-xs text-slate-400">Premium 
product interface</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          {project.imageStats.map((stat) => (
                            <div key={stat} className="rounded-xl 
bg-slate-950/60 p-2">
                              <div className="mb-2 h-1.5 rounded-full 
bg-blue-300/60" />
                              <p className="text-[10px] 
text-slate-300">{stat}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm font-semibold 
text-amber-300">{project.tag}</p>
                    <h3 className="mt-2 text-2xl font-bold 
text-white">{project.title}</h3>
                    <p className="mt-4 leading-7 
text-slate-300">{project.description}</p>
                    <div className="mt-6 grid gap-2">
                      {project.points.map((point) => (
                        <div key={point} className="flex items-center 
gap-2 text-sm text-slate-300">
                          <Zap className="h-4 w-4 text-blue-300" /> 
{point}
                        </div>
                      ))}
                    </div>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-6 inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                      >
                        View Live Build <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </CardContent>
                </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 40 }} whileInView={{ 
         opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ 
        duration: 0.7 }} className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">Live-Style Metrics</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight">Built to look active, trusted, and client-ready.</h2>
            <p className="mt-4 max-w-2xl text-sm text-slate-400">Use these as demo metrics until you replace them with verified real numbers.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-4">
            {metrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  whileHover={{ y: -6, scale: 1.03 }}
                  className="rounded-[2rem] border border-amber-300/20 bg-white/10 p-6 shadow-2xl shadow-amber-500/10 backdrop-blur-xl"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/20 text-amber-200 shadow-lg shadow-amber-400/20">
                    <Icon className="h-6 w-6" />
                  </div>
                  <motion.p
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.1 + 0.15 }}
                    className="text-4xl font-black text-white"
                  >
                    {metric.value}
                  </motion.p>
                  <p className="mt-2 font-semibold text-slate-200">{metric.label}</p>
                  <p className="mt-1 text-xs text-slate-500">{metric.note}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 40 }} whileInView={{ 
         opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ 
        duration: 0.7 }} className="mx-auto max-w-7xl px-6 py-16">
          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-8 backdrop-blur-xl md:p-10">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">UI Mockups</p>
                <h2 className="mt-3 text-4xl font-black tracking-tight">Clean screens clients understand fast.</h2>
                <p className="mt-5 leading-8 text-slate-300">
                  These mockup sections are designed to show clients that you can build more than code—you can build usable products with structure, flow, and polish.
                </p>
              </div>
              <div className="grid gap-4">
                {mockups.map((mockup, index) => (
                  <motion.div key={mockup.title} whileHover={{ x: 8 }} 
transition={{ type: "spring", stiffness: 240, damping: 18 }} 
className="rounded-3xl border border-white/10 bg-slate-950/70 p-5">
                    <div className="mb-4 flex items-center 
justify-between">
                      <p className="font-bold 
text-white">{mockup.title}</p>
                      <span className="rounded-full bg-white/10 px-3 py-1 
text-xs text-slate-300">Mockup 0{index + 1}</span>
                    </div>
                    <p className="text-sm leading-6 
text-slate-400">{mockup.text}</p>
                    <div className="mt-5 grid grid-cols-4 gap-2">
                      <div className="col-span-2 h-16 rounded-2xl 
bg-white/10" />
                      <div className="h-16 rounded-2xl bg-blue-500/30" />
                      <div className="h-16 rounded-2xl bg-amber-400/30" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 40 }} whileInView={{ 
opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ 
duration: 0.7 }} className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] 
text-blue-300">Client Feedback</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight">Sample 
testimonial layout.</h2>
            <p className="mt-4 max-w-2xl text-sm text-slate-400">Replace 
these with real client quotes as soon as you complete jobs.</p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <motion.div
                key={item.quote}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="rounded-[2rem] border border-white/10 
bg-slate-950/70 p-7 shadow-2xl shadow-blue-500/10"
              >
                <div className="mb-5 flex gap-1 text-amber-300">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="leading-7 text-slate-300">“{item.quote}”</p>
                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="font-bold text-white">{item.name}</p>
                  <p className="text-sm text-slate-500">{item.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 40 }} whileInView={{ 
opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ 
duration: 0.7 }} className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-8 flex items-center gap-3">
            <Database className="h-8 w-8 text-amber-300" />
            <h2 className="text-4xl font-black tracking-tight">Tech 
stack</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {stack.map((item) => (
              <motion.span key={item} whileHover={{ y: -4, scale: 1.04 }} 
className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 
text-sm text-slate-200 backdrop-blur">
                {item}
              </motion.span>
            ))}
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 40 }} whileInView={{ 
opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ 
duration: 0.7 }} className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">Pricing</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight">Clear tiers. Built for real projects.</h2>
            <p className="mt-4 max-w-2xl text-sm text-slate-400">Most clients choose Standard for the best balance of speed, quality, and scalability.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Basic",
                price: "$150–$400",
                desc: "Quick wins, fixes, or small features",
                items: ["Bug fixes", "Small UI", "API tweaks", "Fast delivery"],
              },
              {
                name: "Standard",
                price: "$800–$1,500",
                highlight: true,
                desc: "Best value full feature build",
                items: ["Frontend + Backend", "Database setup", "Auth system", "Clean architecture"],
              },
              {
                name: "Premium",
                price: "$2,500+",
                desc: "Full scalable system",
                items: ["Full SaaS build", "Dashboard + admin", 
"Production deploy", "Scalable backend"],
              },
            ].map((tier) => (
              <motion.div key={tier.name} whileHover={{ y: -8, scale: 1.03 
}} className={`rounded-[2rem] border ${tier.highlight ? "border-amber-400" 
: "border-white/10"} bg-white/10 p-7 backdrop-blur-xl shadow-2xl 
${tier.highlight ? "shadow-amber-500/20" : "shadow-blue-500/10"}`}>
                <p className="text-sm uppercase tracking-[0.2em] 
text-slate-400">{tier.name}</p>
                <h3 className="mt-2 text-3xl font-black 
text-white">{tier.price}</h3>
                <p className="mt-3 text-slate-300">{tier.desc}</p>
                <div className="mt-6 grid gap-2">
                  {tier.items.map((item) => (
                    <div key={item} className="flex items-center gap-2 
text-sm text-slate-300">
                      <CheckCircle2 className="h-4 w-4 text-amber-300" /> 
{item}
                    </div>
                  ))}
                </div>
                <button className={`mt-6 w-full rounded-2xl px-5 py-3 
font-semibold ${tier.highlight ? "bg-amber-400 text-slate-900" : 
"bg-white/10 text-white hover:bg-white/20"}`}>
                  Choose {tier.name}
                </button>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, y: 40 }} whileInView={{ 
opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ 
duration: 0.7 }} className="mx-auto max-w-7xl px-6 py-20">
          <div className="rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-amber-400 p-1">
            <div className="rounded-[2.3rem] bg-slate-950 p-10 text-center 
  md:p-16">
              <h2 className="text-4xl font-black tracking-tight 
  md:text-5xl">Need software built right?</h2>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                I build from scratch with a focus on clean architecture, secure backend logic, and production deployment.
              </p>
              <Button size="lg" className="mt-8 rounded-2xl bg-white px-8 text-slate-950 hover:bg-slate-200">
                Contact Me on Upwork <ExternalLink className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </motion.section>
      {activeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ 
scale: 1, opacity: 1 }} className="relative max-w-3xl w-full rounded-3xl border border-white/10 bg-slate-900 p-6 shadow-2xl shadow-blue-500/20">
            <button onClick={() => setActiveProject(null)} 
className="absolute top-4 right-4 text-white text-xl">✕</button>
            <h2 className="text-2xl font-bold mb-2">{activeProject.title}</h2>
            <p className="text-slate-300 mb-4">{activeProject.description}</p>
            {activeProject.link && (
              <a href={activeProject.link} target="_blank" 
              className="inline-block mt-4 rounded-xl bg-blue-500 px-5 py-3 text-white hover:bg-blue-400">
                Visit Live Site
              </a>
            )}
          </motion.div>
        </div>
      )}
      </main>
    </div>
  );
}  
