"use client";
import { useEffect, useState, useRef } from "react";
import Navbar from "@/components/Navbar";
import { projects } from "@/data/projects";

const roles = [
  "Senior Business Analyst",
  "BI Solutions Expert",
  "Healthcare Data Specialist",
  "Analytics Engineer",
];


const skills = [
  {
    cat: "Core Stack",
    items: ["SQL", "Power BI", "Tableau", "Data Modeling", "Python", "Databricks"],
    widths: [90, 85, 80, 80, 60, 70],
  },
  {
    cat: "Data & Platform",
    items: ["Data Governance", "ETL", "Azure", "PySpark"],
    widths: [80, 70, 70, 65],
  },
  {
    cat: "Healthcare Domain",
    items: ["US Healthcare", "RCM", "HIPAA", "Clinical & Financial", "EMR / EHR"],
    widths: [95, 95, 95, 85, 80],
  },
];

const blogs = [
  {
    month: "APR",
    day: "16",
    tag: "AI & Healthcare",
    title: "Enhancing Post Acute Care with AI: From Reactive to Predictive",
    excerpt: "How AI is transforming post acute care settings — from skilled nursing to home health — by predicting readmissions, automating documentation, and surfacing insights clinicians actually use.",
    read: "6 min",
    full: `Post acute care (PAC) sits at one of the most complex intersections in healthcare — high patient acuity, tight margins, and mountains of unstructured data. For years, PAC providers have operated reactively: waiting for a patient to deteriorate before intervening. AI is changing that.

**The Readmission Problem**
Hospital readmissions within 30 days cost the US healthcare system billions annually. In skilled nursing facilities (SNFs), readmission rates often exceed 20%. Traditional risk scoring models rely on static inputs — age, diagnosis codes, length of stay. They miss the signals hiding in daily vitals, nursing notes, and therapy progress logs.

Modern ML models trained on longitudinal EHR data can predict readmission risk 48–72 hours in advance with significantly higher accuracy. In one implementation I worked on, integrating a gradient boosting model into daily care planning reduced 30-day readmissions by 14% within two quarters.

**Documentation Burden — A Silent Crisis**
Clinicians in PAC settings spend nearly 35% of their shift on documentation. AI-powered ambient documentation tools now listen to patient-clinician conversations and auto-populate structured fields in EMR systems. This isn't just efficiency — it means notes are more complete, billing is more accurate, and clinicians have more time at the bedside.

**Where Analytics Fits**
The real power comes from combining AI predictions with clean analytics infrastructure. If your data is siloed across ADT feeds, billing systems, and therapy platforms — no model will save you. The foundation has to be right: unified data models, standardized RCM workflows, and dashboards clinicians trust.

**What's Next**
The PAC providers winning in 2025 aren't the ones with the fanciest AI tools. They're the ones who built clean data foundations first, then layered intelligence on top. Start with your data. The AI follows naturally.`,
  },
  {
    month: "JAN",
    day: "22",
    tag: "Analytics",
    title: "Building Executive Dashboards That Actually Get Used",
    excerpt: "Most dashboards are ignored. Here's how I design BI solutions that drive real decisions in healthcare.",
    read: "6 min",
    full: `Most dashboards die in a shared drive. Here's why — and how to fix it.`,
  },
  {
    month: "DEC",
    day: "10",
    tag: "Data Engineering",
    title: "SQL Patterns Every Analyst Should Know",
    excerpt: "Window functions, CTEs, and query optimization techniques from 6 years of production SQL.",
    read: "8 min",
    full: `SQL is the most underrated skill in data. Here are the patterns that matter most.`,
  },
  {
    month: "NOV",
    day: "03",
    tag: "Healthcare",
    title: "HIPAA-Compliant Data Masking: A Practical Guide",
    excerpt: "How to build a PHI masking pipeline that passes audits without breaking your analytics.",
    read: "7 min",
    full: `PHI masking is not optional. Here's how to do it without breaking your data pipelines.`,
  },
];

export default function Home() {
  const [typed, setTyped] = useState("");
  const [roleIdx, setRoleIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [charIdx, setCharIdx] = useState(0);
  const skillsRef = useRef<HTMLDivElement>(null);
  const [skillsVisible, setSkillsVisible] = useState(false);
  const [filter, setFilter] = useState("All");
  const [activeBlog, setActiveBlog] = useState<null | typeof blogs[0]>(null);

  // Typewriter
  useEffect(() => {
    const cur = roles[roleIdx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setTyped(cur.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
        if (charIdx + 1 === cur.length) {
          setTimeout(() => setDeleting(true), 1400);
        }
      } else {
        setTyped(cur.slice(0, charIdx - 1));
        setCharIdx((c) => c - 1);
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setRoleIdx((r) => (r + 1) % roles.length);
        }
      }
    }, deleting ? 55 : 85);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, roleIdx]);

  // Skill bars animation on scroll
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setSkillsVisible(true); },
      { threshold: 0.2 }
    );
    if (skillsRef.current) obs.observe(skillsRef.current);
    return () => obs.disconnect();
  }, []);

  const categories = ["All", "Analytics", "AI", "Data Engineering", "Data Masking"];
  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <main className="min-h-screen bg-[#0f1117] text-[#e8eaf6]">
      <Navbar />

      {/* HERO */}
      <section id="home" className="max-w-6xl mx-auto px-6 pt-32 pb-24 grid md:grid-cols-2 gap-12 items-center min-h-screen">
        <div>
          {/* Open to work badge */}
          <div className="inline-flex items-center gap-2 bg-[#6c63ff]/10 border border-[#6c63ff]/30 rounded-full px-4 py-1.5 text-sm text-[#6c63ff] mb-6">
            <span className="w-2 h-2 rounded-full bg-[#00d4aa] animate-pulse inline-block" />
            Open to Opportunities
          </div>

          <h1 className="text-5xl font-extrabold leading-tight mb-3">
            Hi, I'm{" "}
            <span className="gradient-text">Raj Tyagi</span>
          </h1>

          <p className="text-xl text-[#9fa8c7] mb-2 h-8">
            {typed}
            <span className="inline-block w-0.5 h-5 bg-[#6c63ff] animate-pulse ml-0.5 align-middle" />
          </p>

          <p className="text-[#9fa8c7] mb-8 leading-relaxed max-w-lg">
            Clarity over complexity. I design data systems and analytics that make decisions more obvious, not more complicated. Built over <span className="text-[#00d4aa] font-semibold">6+ years in healthcare</span>.
          </p>

          <div className="flex gap-4 flex-wrap">
            <a href="#projects" className="bg-gradient-to-r from-[#6c63ff] to-[#8b5cf6] text-white font-semibold px-6 py-3 rounded-xl hover:opacity-85 transition-all hover:-translate-y-0.5">
              View Projects
            </a>
            <a href="#contact" className="border border-[#6c63ff] text-[#6c63ff] font-semibold px-6 py-3 rounded-xl hover:bg-[#6c63ff]/10 transition-all">
              Get in Touch
            </a>
          </div>

          {/* Social links */}
          <div className="flex gap-4 mt-8">
            <a href="https://github.com/tyagiraj1" target="_blank" rel="noreferrer" className="text-[#5c6690] hover:text-[#6c63ff] text-sm transition-colors">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/raj-tyagi-595b4317b/" target="_blank" rel="noreferrer" className="text-[#5c6690] hover:text-[#6c63ff] text-sm transition-colors">LinkedIn ↗</a>
            <a href="mailto:tyagiraj67@gmail.com" className="text-[#5c6690] hover:text-[#6c63ff] text-sm transition-colors">Email ↗</a>
          </div>
        </div>

        {/* Hero card */}
        <div className="hidden md:block">
          <div className="card p-7 max-w-sm ml-auto">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#6c63ff] to-[#00d4aa] flex items-center justify-center font-bold text-white text-lg flex-shrink-0">RT</div>
              <div>
                <p className="font-semibold">Raj Tyagi</p>
                <p className="text-sm text-[#9fa8c7]">Senior Business Analyst</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-5">
              {[["6+", "Years"], ["Plenty+", "Projects"], ["1 Done Right", "Domain"]].map(([n, l]) => (
                <div key={l} className="bg-[#22263a] rounded-xl p-3 text-center">
                  <div className="text-xl font-bold text-[#6c63ff]">{n}</div>
                  <div className="text-xs text-[#9fa8c7] mt-0.5">{l}</div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {["Agile Delivery", "Stakeholder Thinking", "Business First", "Data Storytelling", "Decision Intelligence"].map((s) => (
                <span key={s} className="text-xs bg-[#6c63ff]/12 border border-[#6c63ff]/22 text-[#6c63ff] rounded-full px-3 py-1 font-medium">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="max-w-6xl mx-auto px-6 py-20" ref={skillsRef}>
        <p className="text-xs font-bold tracking-widest text-[#6c63ff] uppercase mb-2">Expertise</p>
        <h2 className="text-3xl font-bold mb-2">Technical Skills</h2>
        <p className="text-[#9fa8c7] mb-10">Stack I use to build end-to-end data solutions.</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {skills.map((cat) => (
            <div key={cat.cat} className="card p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#00d4aa] mb-4">{cat.cat}</h3>
              {cat.items.map((item) => (
                <div key={item} className="flex items-center justify-between mb-3">
                  <span className="text-sm text-[#9fa8c7]">{item}</span>
                  <div className="w-20 h-1.5 bg-[#22263a] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#6c63ff] to-[#00d4aa] transition-all duration-1000"
                      style={{ width: skillsVisible ? `${cat.widths[cat.items.indexOf(item)]}%` : "0%" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-20">
        <p className="text-xs font-bold tracking-widest text-[#6c63ff] uppercase mb-2">Portfolio</p>
        <h2 className="text-3xl font-bold mb-2">Featured Projects</h2>
        <p className="text-[#9fa8c7] mb-8">Real-world solutions in analytics, AI, and data engineering.</p>

        {/* Filter */}
        <div className="flex gap-2 flex-wrap mb-8">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${
                filter === c
                  ? "bg-[#6c63ff] border-[#6c63ff] text-white"
                  : "border-[#6c63ff]/20 text-[#9fa8c7] hover:border-[#6c63ff] hover:text-[#6c63ff]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((p) => (
            <div key={p.title} className="card flex flex-col">
              <div className="h-36 bg-[#22263a] rounded-t-[14px] flex items-center justify-center text-5xl">
                {p.icon}
              </div>
              <div className="p-5 flex flex-col flex-1">
                <span className="text-xs font-bold text-[#6c63ff] bg-[#6c63ff]/10 border border-[#6c63ff]/20 rounded-full px-2.5 py-0.5 w-fit mb-3">{p.category}</span>
                <h3 className="font-bold text-base mb-2">{p.title}</h3>
                <p className="text-sm text-[#9fa8c7] mb-3 leading-relaxed flex-1">{p.description}</p>
                <div className="text-xs text-[#00d4aa] bg-[#00d4aa]/07 border-l-2 border-[#00d4aa] pl-2.5 py-1.5 rounded-r mb-4">{p.impact}</div>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-[#5c6690] font-mono truncate max-w-[60%]">{p.techStack.slice(0, 3).join(" · ")}</p>
                  <a href={p.githubUrl} target="_blank" rel="noreferrer" className="text-xs text-[#6c63ff] font-semibold hover:underline">GitHub ↗</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BLOG */}
      <section id="blog" className="max-w-6xl mx-auto px-6 py-20">
        <p className="text-xs font-bold tracking-widest text-[#6c63ff] uppercase mb-2">Writing</p>
        <h2 className="text-3xl font-bold mb-2">Blog & Articles</h2>
        <p className="text-[#9fa8c7] mb-10">Thoughts on analytics, data systems, and engineering.</p>
        <div className="flex flex-col gap-4">
          {blogs.map((b) => (
  <div
    key={b.title}
    onClick={() => setActiveBlog(b)}
    className="card p-5 flex gap-5 items-start cursor-pointer hover:border-[#6c63ff] hover:translate-x-1 transition-all"
  >
    <div className="bg-[#22263a] rounded-xl p-3 text-center flex-shrink-0 w-14">
      <div className="text-xs text-[#5c6690] font-bold uppercase">{b.month}</div>
      <div className="text-xl font-bold text-[#6c63ff]">{b.day}</div>
    </div>
    <div>
      <span className="text-xs font-bold text-[#6c63ff] bg-[#6c63ff]/10 rounded-full px-2.5 py-0.5 mb-2 inline-block">{b.tag}</span>
      <h3 className="font-bold mb-1">{b.title}</h3>
      <p className="text-sm text-[#9fa8c7] leading-relaxed mb-1">{b.excerpt}</p>
      <p className="text-xs text-[#5c6690]">📖 {b.read} read · <span className="text-[#6c63ff]">Read more →</span></p>
    </div>
  </div>
))}

{/* Blog Modal */}
{activeBlog && (
  <div
    className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
    onClick={() => setActiveBlog(null)}
  >
    <div
      className="bg-[#1a1d27] border border-[#6c63ff]/30 rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-8"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex justify-between items-start mb-4">
        <span className="text-xs font-bold text-[#6c63ff] bg-[#6c63ff]/10 rounded-full px-3 py-1">{activeBlog.tag}</span>
        <button onClick={() => setActiveBlog(null)} className="text-[#5c6690] hover:text-white text-xl transition-colors">✕</button>
      </div>
      <h2 className="text-2xl font-bold mb-2">{activeBlog.title}</h2>
      <p className="text-xs text-[#5c6690] mb-6">📖 {activeBlog.read} read</p>
      <div className="text-[#9fa8c7] leading-relaxed whitespace-pre-line text-sm">
        {activeBlog.full}
      </div>
    </div>
  </div>
)}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-20">
        <p className="text-xs font-bold tracking-widest text-[#6c63ff] uppercase mb-2">Let's Talk</p>
        <h2 className="text-3xl font-bold mb-2">Contact & Resume</h2>
        <p className="text-[#9fa8c7] mb-10">Open for full-time roles, consulting, and collaborations.</p>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="flex flex-col gap-4">
            {[
              { icon: "✉", label: "Email", val: "tyagiraj67@gmail.com", href: "mailto:tyagiraj67@gmail.com" },
              { icon: "🔗", label: "LinkedIn", val: "raj-tyagi-595b4317b", href: "https://www.linkedin.com/in/raj-tyagi-595b4317b/" },
              { icon: "💻", label: "GitHub", val: "github.com/tyagiraj1", href: "https://github.com/tyagiraj1" },
              { icon: "📍", label: "Location", val: "Noida, Uttar Pradesh, India", href: null },
            ].map((item) => (
              <div key={item.label} className="card p-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#6c63ff]/12 flex items-center justify-center text-lg flex-shrink-0">{item.icon}</div>
                <div>
                  <p className="text-xs text-[#5c6690] mb-0.5">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noreferrer" className="text-sm font-semibold text-[#6c63ff] hover:underline">{item.val}</a>
                  ) : (
                    <p className="text-sm font-semibold">{item.val}</p>
                  )}
                </div>
              </div>
            ))}
            <a href="/resume.pdf" download className="bg-gradient-to-r from-[#6c63ff] to-[#00d4aa] text-white font-bold py-3 rounded-xl text-center hover:opacity-85 transition-opacity mt-2">
              ↓ Download Resume (PDF)
            </a>
          </div>

          {/* Contact form */}
          <div className="card p-6 flex flex-col gap-4">
            {[
              { label: "Your Name", type: "text", placeholder: "Recruiter Name" },
              { label: "Email", type: "email", placeholder: "recruiter@company.com" },
            ].map((f) => (
              <div key={f.label}>
                <label className="text-xs font-semibold text-[#9fa8c7] block mb-1.5">{f.label}</label>
                <input type={f.type} placeholder={f.placeholder}
                  className="w-full bg-[#22263a] border border-[#6c63ff]/18 rounded-lg px-4 py-2.5 text-sm text-[#e8eaf6] outline-none focus:border-[#6c63ff] transition-colors placeholder:text-[#5c6690]"
                />
              </div>
            ))}
            <div>
              <label className="text-xs font-semibold text-[#9fa8c7] block mb-1.5">Message</label>
              <textarea placeholder="I'd like to discuss an opportunity..." rows={4}
                className="w-full bg-[#22263a] border border-[#6c63ff]/18 rounded-lg px-4 py-2.5 text-sm text-[#e8eaf6] outline-none focus:border-[#6c63ff] transition-colors resize-none placeholder:text-[#5c6690]"
              />
            </div>
            <button className="bg-gradient-to-r from-[#6c63ff] to-[#8b5cf6] text-white font-bold py-3 rounded-xl hover:opacity-85 transition-all hover:-translate-y-0.5">
              Send Message →
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#6c63ff]/15 text-center py-8 text-sm text-[#5c6690]">
        <p>© 2025 Raj Tyagi · <span className="gradient-text font-semibold">InsightInfinity</span> · Built with Next.js & Tailwind CSS</p>
        <p className="mt-1 text-xs">insightinfinity.tech</p>
      </footer>
    </main>
  );
}