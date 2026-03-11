import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ArrowRight,
  BarChart3,
  Compass,
  Database,
  Facebook,
  Instagram,
  Layers,
  LineChart,
  Linkedin,
  Menu,
  Quote,
  Star,
  Target,
  TrendingUp,
  Twitter,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";

// ─── Navbar ────────────────────────────────────────────────────────────────────
function Navbar() {
  const [open, setOpen] = useState(false);
  const navLinks = [
    { label: "About", href: "#about", ocid: "nav.about.link" },
    { label: "Services", href: "#services", ocid: "nav.services.link" },
    {
      label: "Case Studies",
      href: "#case-studies",
      ocid: "nav.case_studies.link",
    },
    { label: "Blog", href: "#resources", ocid: "nav.blog.link" },
    { label: "Contact", href: "#cta", ocid: "nav.contact.link" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-0">
            <span
              className="font-heading font-extrabold text-xl md:text-2xl"
              style={{ color: "#E05534" }}
            >
              NXT
            </span>
            <span className="font-heading font-bold text-xl md:text-2xl text-white">
              ScaleUp
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                data-ocid={l.ocid}
                className="font-body text-sm text-gray-300 transition-colors duration-200 hover:text-white"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#cta"
              data-ocid="nav.book_strategy_call.button"
              className="btn-brand text-sm"
              style={{ padding: "10px 24px" }}
            >
              Book a Strategy Call
            </a>
          </nav>

          {/* Mobile toggle */}
          <button
            type="button"
            className="md:hidden text-white p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-black border-t border-gray-900 px-4 pb-6 pt-4">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              data-ocid={l.ocid}
              className="block font-body text-gray-300 py-3 border-b border-gray-900"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#cta"
            data-ocid="nav.book_strategy_call.button"
            className="btn-brand block text-center mt-4 text-sm"
          >
            Book a Strategy Call
          </a>
        </div>
      )}
    </header>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────
function Hero() {
  const stats = [
    { value: "50+", label: "Clients" },
    { value: "3x", label: "Average ROI" },
    { value: "5+", label: "Years Experience" },
    { value: "100+", label: "Campaigns" },
  ];
  return (
    <section
      className="min-h-screen bg-black flex flex-col justify-center pt-20"
      id="hero"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-px" style={{ backgroundColor: "#E05534" }} />
            <span className="section-label">Growth Marketing Agency</span>
          </div>

          <h1 className="font-heading font-extrabold text-4xl md:text-6xl lg:text-7xl text-white leading-tight mb-6">
            Full-Funnel Growth Marketing for{" "}
            <span style={{ color: "#E05534" }}>B2B Companies</span> in Africa.
          </h1>

          <p className="font-body text-lg md:text-xl text-gray-400 mb-6 max-w-3xl leading-relaxed">
            A performance-led growth marketing agency helping B2B companies in
            Africa scale through full-funnel, data-driven strategies that turn
            brand awareness into real business growth.
          </p>

          <p className="font-body text-base text-gray-500 mb-10 max-w-2xl leading-relaxed">
            NXTScaleUp is a growth marketing agency that helps B2B companies in
            Africa grow — not just for a quick spike, but for real, lasting
            results. We fix messy marketing systems and build engines for real
            growth.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#cta"
              data-ocid="hero.book_strategy_call.primary_button"
              className="btn-brand text-center"
            >
              Book a Strategy Call
            </a>
            <a
              href="#services"
              data-ocid="hero.explore_services.secondary_button"
              className="btn-outline-white text-center"
            >
              Explore Our Services
            </a>
          </div>

          <div className="mt-16 pt-10 border-t border-gray-800 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label}>
                <div
                  className="font-heading font-extrabold text-3xl md:text-4xl"
                  style={{ color: "#E05534" }}
                >
                  {s.value}
                </div>
                <div className="font-body text-sm text-gray-500 mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── About ───────────────────────────────────────────────────────────────────
function About() {
  const pillars = [
    {
      icon: <Layers size={28} style={{ color: "#E05534" }} />,
      title: "Full-Funnel Growth Focus",
      desc: "We don't operate in silos. Every strategy we build connects awareness to revenue — so every part of the funnel works together.",
    },
    {
      icon: <Database size={28} style={{ color: "#E05534" }} />,
      title: "Data, Attribution & CRM-Led Decision Making",
      desc: "We make decisions based on data, not gut feel. Our attribution models and CRM strategies ensure you know exactly what's working.",
    },
    {
      icon: <Target size={28} style={{ color: "#E05534" }} />,
      title: "Performance Mindset with Brand-Building Discipline",
      desc: "Short-term results and long-term brand equity aren't mutually exclusive. We build both simultaneously for compounding growth.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="section-label mb-4">Who We Are</p>
        <div className="grid md:grid-cols-2 gap-16 items-start mb-16">
          <div>
            <h2 className="font-heading font-extrabold text-3xl md:text-5xl text-black mb-6 leading-tight">
              We Are NXTScaleUp
            </h2>
            <p className="font-body text-gray-600 leading-relaxed mb-4">
              NXTScaleUp is a full-funnel growth marketing agency built
              specifically for B2B companies operating in Africa and emerging
              markets. We combine performance marketing, data analytics, and
              strategic consulting to help ambitious businesses scale faster and
              smarter.
            </p>
            <p className="font-body text-gray-600 leading-relaxed">
              We don't just run campaigns — we build growth systems. Whether
              you're a Series A startup trying to establish market presence or
              an established enterprise looking to optimize your pipeline,
              NXTScaleUp delivers tailored strategies that turn marketing spend
              into measurable business outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div
              className="p-8 border-l-4 bg-gray-50"
              style={{ borderLeftColor: "#E05534" }}
            >
              <h3 className="font-heading font-bold text-xl text-black mb-3">
                Our Mission
              </h3>
              <p className="font-body text-gray-600 leading-relaxed">
                To empower B2B companies in Africa with world-class growth
                marketing systems that drive sustainable revenue, reduce
                marketing waste, and build lasting competitive advantage.
              </p>
            </div>
            <div className="p-8 border-l-4 border-black bg-gray-50">
              <h3 className="font-heading font-bold text-xl text-black mb-3">
                Our Vision
              </h3>
              <p className="font-body text-gray-600 leading-relaxed">
                To become the defining growth marketing partner for B2B
                companies across Africa — setting the standard for data-driven,
                performance-led marketing on the continent.
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {pillars.map((p) => (
            <div key={p.title} className="card-light p-8">
              <div className="mb-4">{p.icon}</div>
              <h3 className="font-heading font-bold text-lg text-black mb-3">
                {p.title}
              </h3>
              <p className="font-body text-sm text-gray-600 leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        <a
          href="#services"
          data-ocid="about.learn_more.button"
          className="btn-outline-brand inline-block"
        >
          Learn More About Us
        </a>
      </div>
    </section>
  );
}

// ─── Services ────────────────────────────────────────────────────────────────
function Services() {
  const services = [
    {
      icon: <BarChart3 size={32} style={{ color: "#E05534" }} />,
      title: "Performance Marketing",
      desc: "We run high-converting paid ads, SEO campaigns, content marketing, and automated email sequences that bring in qualified leads consistently.",
    },
    {
      icon: <Database size={32} style={{ color: "#E05534" }} />,
      title: "Data & Analytics",
      desc: "We implement CRM tools, build predictive attribution models, and deploy CRO tactics to maximize every dollar you spend.",
    },
    {
      icon: <Compass size={32} style={{ color: "#E05534" }} />,
      title: "Digital Strategy",
      desc: "From digital transformation roadmaps to business consulting, we align your digital channels with your growth goals.",
    },
  ];

  return (
    <section id="services" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="section-label mb-4">What We Do</p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <h2 className="font-heading font-extrabold text-3xl md:text-5xl text-white leading-tight max-w-xl">
            Our Core Services
          </h2>
          <p className="font-body text-gray-400 max-w-md">
            We build and execute growth strategies that span the full marketing
            funnel.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {services.map((s) => (
            <div
              key={s.title}
              className="card-dark p-8"
              style={{ borderTop: "3px solid #E05534" }}
            >
              <div className="mb-6">{s.icon}</div>
              <h3
                className="font-heading font-bold text-xl mb-4"
                style={{ color: "#E05534" }}
              >
                {s.title}
              </h3>
              <p className="font-body text-sm text-gray-400 leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        <a
          href="#cta"
          data-ocid="services.view_all.button"
          className="btn-outline-white inline-block"
        >
          View All Services
        </a>
      </div>
    </section>
  );
}

// ─── Growth Framework ────────────────────────────────────────────────────────
function GrowthFramework() {
  const steps = [
    {
      num: "01",
      title: "Discover & Audit",
      desc: "We deep-dive into your business, market, competitors, and existing marketing data to understand where you are and where the gaps are.",
    },
    {
      num: "02",
      title: "Strategy & Planning",
      desc: "We build a tailored, full-funnel growth strategy with clear goals, channel mix, and KPIs aligned to your business objectives.",
    },
    {
      num: "03",
      title: "Implementation & Execution",
      desc: "Our team executes across all channels — paid media, SEO, content, CRM, and more — with speed, precision, and full accountability.",
    },
    {
      num: "04",
      title: "Scale & Optimize",
      desc: "We continuously monitor, test, and optimize every part of your marketing engine to compound growth and reduce cost-per-acquisition.",
    },
  ];

  return (
    <section
      id="framework"
      className="py-24"
      style={{ backgroundColor: "#F7F7F5" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="section-label mb-4">How We Work</p>
        <h2 className="font-heading font-extrabold text-3xl md:text-5xl text-black leading-tight mb-16">
          Our Growth Framework
        </h2>

        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {steps.map((s, i) => (
            <div key={s.num} className="relative">
              {i < steps.length - 1 && (
                <div
                  className="hidden md:block absolute top-8 h-px"
                  style={{
                    backgroundColor: "#E05534",
                    opacity: 0.3,
                    width: "calc(100% - 40px)",
                    left: "50px",
                  }}
                />
              )}
              <div
                className="font-heading font-extrabold text-5xl md:text-6xl mb-4"
                style={{ color: "#E05534", opacity: 0.25 }}
              >
                {s.num}
              </div>
              <h3 className="font-heading font-bold text-lg text-black mb-3">
                {s.title}
              </h3>
              <p className="font-body text-sm text-gray-600 leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        <a
          href="#cta"
          data-ocid="framework.see_how.button"
          className="btn-brand inline-block"
        >
          See How It Works
        </a>
      </div>
    </section>
  );
}

// ─── Industries ───────────────────────────────────────────────────────────────
function Industries() {
  const industries = [
    "Fintech",
    "SaaS",
    "Healthcare",
    "E-commerce",
    "Logistics",
    "Education",
    "Manufacturing",
    "Professional Services",
    "AgriTech",
    "Insurance",
    "Real Estate",
    "Media & Publishing",
  ];

  return (
    <section id="industries" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="section-label mb-4">Who We Serve</p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <h2 className="font-heading font-extrabold text-3xl md:text-5xl text-black leading-tight max-w-xl">
            Industries We Work With
          </h2>
          <p className="font-body text-gray-500 max-w-sm">
            B2B companies, startups, and scale-ups across Africa and emerging
            markets.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 mb-12">
          {industries.map((ind) => (
            <span
              key={ind}
              className="industry-tag font-body text-sm px-5 py-2 border-2 cursor-default transition-all duration-200"
              style={{ borderColor: "#E05534", color: "#E05534" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor =
                  "#E05534";
                (e.currentTarget as HTMLElement).style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor =
                  "transparent";
                (e.currentTarget as HTMLElement).style.color = "#E05534";
              }}
            >
              {ind}
            </span>
          ))}
        </div>

        <a
          href="#case-studies"
          data-ocid="industries.see_case_studies.button"
          className="btn-outline-brand inline-block"
        >
          See Case Studies
        </a>
      </div>
    </section>
  );
}

// ─── Why Choose Us ────────────────────────────────────────────────────────────
function WhyUs() {
  const features = [
    {
      icon: <TrendingUp size={32} style={{ color: "#E05534" }} />,
      title: "Results-Driven Strategies",
      desc: "Every strategy we build is tied to measurable business outcomes. No vanity metrics, no fluff — just real results that move the needle.",
    },
    {
      icon: <LineChart size={32} style={{ color: "#E05534" }} />,
      title: "Data-Powered Insights",
      desc: "We use data and analytics at every stage to make smarter decisions, reduce waste, and maximize your marketing ROI.",
    },
    {
      icon: <Zap size={32} style={{ color: "#E05534" }} />,
      title: "Tailored Growth Plans",
      desc: "We don't believe in one-size-fits-all. Every plan is customized to your industry, stage, and growth goals.",
    },
  ];

  return (
    <section id="why-us" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="section-label mb-4">Why NXTScaleUp</p>
        <h2 className="font-heading font-extrabold text-3xl md:text-5xl text-white leading-tight max-w-xl mb-4">
          Why Businesses Trust NXTScaleUp
        </h2>
        <p className="font-body text-gray-400 mb-14 max-w-2xl">
          We don't just run campaigns — we build growth systems. Here's what
          sets us apart.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {features.map((f) => (
            <div key={f.title} className="card-dark p-8">
              <div className="mb-5">{f.icon}</div>
              <h3 className="font-heading font-bold text-xl text-white mb-3">
                {f.title}
              </h3>
              <p className="font-body text-sm text-gray-400 leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>

        <a
          href="#cta"
          data-ocid="why_us.book_consultation.button"
          className="btn-brand inline-block"
        >
          Book a Consultation
        </a>
      </div>
    </section>
  );
}

// ─── Case Studies ─────────────────────────────────────────────────────────────
function CaseStudies() {
  const cases = [
    {
      client: "AfriPay",
      industry: "Fintech",
      problem:
        "Low lead quality from digital ads, high cost-per-acquisition, and a fragmented funnel.",
      solution:
        "Rebuilt full-funnel paid media strategy with targeted audience segmentation and conversion tracking.",
      result: "3.2x ROI",
      resultLabel: "in 90 days",
    },
    {
      client: "LogiRoute Africa",
      industry: "Logistics",
      problem:
        "No digital presence or inbound lead pipeline — entirely dependent on referrals.",
      solution:
        "Built an integrated SEO + content marketing + CRM system from scratch.",
      result: "140%",
      resultLabel: "increase in qualified leads",
    },
    {
      client: "MedConnect SaaS",
      industry: "SaaS / Healthcare",
      problem:
        "High customer acquisition cost and poor trial-to-paid conversion rates.",
      solution:
        "Full CRO audit, data attribution overhaul, and lifecycle email automation.",
      result: "2.5x",
      resultLabel: "revenue growth in 6 months",
    },
  ];

  return (
    <section id="case-studies" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="section-label mb-4">Success Stories</p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <h2 className="font-heading font-extrabold text-3xl md:text-5xl text-black leading-tight">
            Client Success Stories
          </h2>
          <p className="font-body text-gray-500">
            Real results for real businesses across Africa.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {cases.map((c, i) => (
            <div
              key={c.client}
              data-ocid={`case_studies.item.${i + 1}`}
              className="card-light p-8 flex flex-col"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-heading font-bold text-xl text-black">
                  {c.client}
                </h3>
                <span
                  className="font-body text-xs px-3 py-1 text-white"
                  style={{ backgroundColor: "#E05534" }}
                >
                  {c.industry}
                </span>
              </div>

              <div className="space-y-4 flex-1">
                <div>
                  <p className="font-body text-xs font-medium text-gray-400 uppercase tracking-wider mb-1">
                    Problem
                  </p>
                  <p className="font-body text-sm text-gray-600">{c.problem}</p>
                </div>
                <div>
                  <p className="font-body text-xs font-medium text-gray-400 uppercase tracking-wider mb-1">
                    Solution
                  </p>
                  <p className="font-body text-sm text-gray-600">
                    {c.solution}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100">
                <p className="font-body text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
                  Result
                </p>
                <div
                  className="font-heading font-extrabold text-4xl"
                  style={{ color: "#E05534" }}
                >
                  {c.result}
                </div>
                <p className="font-body text-sm text-gray-500 mt-1">
                  {c.resultLabel}
                </p>
              </div>
            </div>
          ))}
        </div>

        <a
          href="#cta"
          data-ocid="case_studies.view_more.button"
          className="btn-outline-brand inline-block"
        >
          View More Case Studies
        </a>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function Testimonials() {
  const testimonials = [
    {
      quote:
        "NXTScaleUp transformed our entire marketing approach. Within 3 months, our pipeline doubled and our cost-per-lead dropped by 40%. They're not just an agency — they're a true growth partner.",
      name: "Amara D.",
      title: "CEO",
      company: "AfriPay",
      initials: "AD",
    },
    {
      quote:
        "The data-driven approach blew us away. They didn't just run ads — they rebuilt how we think about marketing. Our digital revenue grew 2x in less than a year.",
      name: "Kofi M.",
      title: "Head of Growth",
      company: "LogiRoute Africa",
      initials: "KM",
    },
    {
      quote:
        "Working with NXTScaleUp felt like having an in-house growth team. They understood our market, moved fast, and delivered results that exceeded our targets.",
      name: "Fatima S.",
      title: "Co-Founder",
      company: "MedConnect SaaS",
      initials: "FS",
    },
  ];

  return (
    <section
      id="testimonials"
      className="py-24"
      style={{ backgroundColor: "#F2F2F2" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="section-label mb-4">Testimonials</p>
        <h2 className="font-heading font-extrabold text-3xl md:text-5xl text-black mb-14 leading-tight">
          What Our Clients Say
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              data-ocid={`testimonials.item.${i + 1}`}
              className="bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <Quote
                size={32}
                style={{ color: "#E05534" }}
                className="mb-6 opacity-60"
              />
              <p className="font-body text-gray-700 leading-relaxed mb-8 text-sm">
                {t.quote}
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-heading font-bold text-sm text-white flex-shrink-0"
                  style={{ backgroundColor: "#E05534" }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-heading font-bold text-black text-sm">
                    {t.name}
                  </p>
                  <p className="font-body text-xs text-gray-500">
                    {t.title}, {t.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Resources ───────────────────────────────────────────────────────────────
function Resources() {
  const posts = [
    {
      category: "Marketing Strategies",
      title: "How to Build a Full-Funnel B2B Marketing Strategy from Scratch",
      excerpt:
        "Most B2B companies jump straight to lead gen without building the foundation. Here's the framework we use with every new client...",
    },
    {
      category: "Business Scaling Tips",
      title: "5 Signs Your Marketing System Is Broken (And How to Fix It)",
      excerpt:
        "If your leads are low quality, your CAC is rising, or your team is guessing — your marketing system needs a rebuild. Here's how to spot the signs...",
    },
    {
      category: "Automation Insights",
      title: "CRM Strategy vs CRM Software: Why Most Companies Get It Wrong",
      excerpt:
        "Having a CRM tool isn't the same as having a CRM strategy. Here's why the difference matters and how to build one that drives revenue...",
    },
  ];

  return (
    <section id="resources" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="section-label mb-4">Insights</p>
        <h2 className="font-heading font-extrabold text-3xl md:text-5xl text-black leading-tight mb-14">
          Growth Insights &amp; Resources
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {posts.map((p, i) => (
            <article
              key={p.title}
              data-ocid={`resources.item.${i + 1}`}
              className="card-light flex flex-col"
            >
              <div
                className="h-48 flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",
                }}
              >
                <Star
                  size={40}
                  style={{ color: "#E05534" }}
                  className="opacity-40"
                />
              </div>
              <div className="p-8 flex flex-col flex-1">
                <span
                  className="font-body text-xs font-medium px-3 py-1 text-white inline-block mb-4 self-start"
                  style={{ backgroundColor: "#E05534" }}
                >
                  {p.category}
                </span>
                <h3 className="font-heading font-bold text-lg text-black mb-3 leading-snug">
                  {p.title}
                </h3>
                <p className="font-body text-sm text-gray-600 leading-relaxed flex-1">
                  {p.excerpt}
                </p>
                <a
                  href="#resources"
                  className="font-body text-sm font-medium mt-6 flex items-center gap-2 transition-all duration-200"
                  style={{ color: "#E05534" }}
                >
                  Read More <ArrowRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <a
          href="#resources"
          data-ocid="resources.read_insights.button"
          className="btn-outline-brand inline-block"
        >
          Read Our Insights
        </a>
      </div>
    </section>
  );
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────
function FAQ() {
  const faqs = [
    {
      q: "What does NXTScaleUp do?",
      a: "NXTScaleUp is a full-funnel growth marketing agency that helps B2B companies in Africa and emerging markets grow through data-driven, performance-led marketing strategies. We handle everything from brand awareness to lead generation, CRM, and revenue optimization.",
    },
    {
      q: "Who are your services best suited for?",
      a: "Our services are best suited for B2B companies, startups, and scale-ups in Africa and emerging markets that are ready to invest in sustainable, long-term growth. Whether you're building your marketing from scratch or optimizing an existing system, we can help.",
    },
    {
      q: "What's the difference between CRM strategy and CRM software?",
      a: "CRM software is the tool (e.g., HubSpot, Salesforce). CRM strategy is how you use it — defining your sales process, lead scoring, automation workflows, and reporting. Most companies have the software but no strategy. We help you build both.",
    },
    {
      q: "Do you provide customized growth strategies?",
      a: "Yes, absolutely. Every business is unique, and we don't believe in cookie-cutter solutions. We audit your current marketing, understand your goals, and build a tailored growth strategy that fits your industry, stage, and budget.",
    },
    {
      q: "How do I get started with NXTScaleUp?",
      a: "Getting started is simple. Just book a free strategy call with our team and we'll walk you through our process, understand your goals, and recommend the right approach. You can also reach us directly at hello@nxtscaleup.com.",
    },
  ];

  return (
    <section id="faq" className="py-24 bg-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="section-label mb-4">FAQ</p>
        <h2 className="font-heading font-extrabold text-3xl md:text-5xl text-white mb-14 leading-tight">
          Frequently Asked Questions
        </h2>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={f.q}
              value={`faq-${i + 1}`}
              data-ocid={`faq.item.${i + 1}`}
              className="border border-gray-800 px-6"
            >
              <AccordionTrigger className="font-heading font-semibold text-white text-left hover:no-underline py-5">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="font-body text-gray-400 text-sm leading-relaxed pb-5">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

// ─── Final CTA ────────────────────────────────────────────────────────────────
function FinalCTA() {
  return (
    <section id="cta" className="py-24" style={{ backgroundColor: "#E05534" }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-heading font-extrabold text-4xl md:text-6xl text-white mb-6 leading-tight">
          Ready to Scale Your Business?
        </h2>
        <p
          className="font-body text-lg mb-10 max-w-xl mx-auto leading-relaxed"
          style={{ color: "rgba(255,255,255,0.8)" }}
        >
          Stop guessing and start growing. Let's build a marketing engine that
          delivers real, measurable results for your business.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="mailto:hello@nxtscaleup.com"
            data-ocid="cta.book_strategy_call.button"
            className="btn-dark text-center"
          >
            Book a Strategy Call
          </a>
          <a
            href="mailto:hello@nxtscaleup.com"
            data-ocid="cta.contact_team.button"
            className="btn-outline-white text-center"
          >
            Contact Our Team
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const navLinks = [
    { label: "About", href: "#about", ocid: "footer.about.link" },
    { label: "Services", href: "#services", ocid: "footer.services.link" },
    {
      label: "Case Studies",
      href: "#case-studies",
      ocid: "footer.case_studies.link",
    },
    { label: "Blog", href: "#resources", ocid: "footer.blog.link" },
    { label: "Contact", href: "#cta", ocid: "footer.contact.link" },
  ];

  const socials = [
    { Icon: Twitter, label: "Twitter", href: "https://twitter.com/nxtscaleup" },
    {
      Icon: Linkedin,
      label: "LinkedIn",
      href: "https://linkedin.com/company/nxtscaleup",
    },
    {
      Icon: Instagram,
      label: "Instagram",
      href: "https://instagram.com/nxtscaleup",
    },
    {
      Icon: Facebook,
      label: "Facebook",
      href: "https://facebook.com/nxtscaleup",
    },
  ];

  return (
    <footer className="bg-black border-t border-gray-900 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-0 mb-2">
              <span
                className="font-heading font-extrabold text-2xl"
                style={{ color: "#E05534" }}
              >
                NXT
              </span>
              <span className="font-heading font-bold text-2xl text-white">
                ScaleUp
              </span>
            </div>
            <p className="font-body text-sm text-gray-500">
              Full-Funnel Growth Marketing for B2B Africa
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-6 mb-8">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              data-ocid={l.ocid}
              className="font-body text-sm text-gray-500 hover:text-white transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex gap-4 mb-10">
          {socials.map(({ Icon, label, href }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 border border-gray-800 flex items-center justify-center text-gray-500 hover:text-white hover:border-gray-600 transition-all duration-200"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>

        <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="font-body text-sm text-gray-600">
            © {year} NXTScaleUp. All rights reserved.
          </p>
          <div className="flex flex-col md:flex-row gap-4 md:items-center">
            <a
              href="mailto:hello@nxtscaleup.com"
              className="font-body text-sm text-gray-500 hover:text-white transition-colors"
            >
              hello@nxtscaleup.com
            </a>
            <span className="font-body text-xs text-gray-700">
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                className="hover:text-gray-400 transition-colors"
                target="_blank"
                rel="noreferrer"
              >
                caffeine.ai
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="font-body">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <GrowthFramework />
        <Industries />
        <WhyUs />
        <CaseStudies />
        <Testimonials />
        <Resources />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
