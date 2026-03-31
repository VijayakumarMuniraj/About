'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import {
  Activity,
  Bot,
  CheckCircle2,
  CloudCog,
  Menu,
  Shield,
  Swords,
  X,
  Star
} from 'lucide-react';
import { useMemo, useState } from 'react';

const ThreatScene = dynamic(() => import('@/components/ThreatScene'), { ssr: false });

const services = [
  {
    key: 'vapt',
    title: 'Vulnerability Assessment & Penetration Testing',
    description:
      'Manual adversary simulation with exploit validation across applications, APIs, cloud surfaces, and identity layers.',
    features: ['Exploit-backed findings', 'Attack path chaining', 'Executive + technical reporting'],
    pricing: '₹10–30L',
    duration: '2–4 weeks',
    icon: Shield
  },
  {
    key: 'aiml',
    title: 'AI/ML Security Testing',
    description:
      'Model abuse simulation, prompt injection testing, data exfiltration path discovery, and safety control hardening.',
    features: ['Prompt & jailbreak testing', 'Model threat modeling', 'Guardrail bypass validation'],
    pricing: '₹12–20L',
    duration: '3–4 weeks',
    icon: Bot
  },
  {
    key: 'devsecops',
    title: 'DevSecOps & Cloud Security',
    description:
      'Secure SDLC and cloud architecture reviews with policy-as-code, IaC scanning validation, and runtime control tuning.',
    features: ['Pipeline hardening', 'Cloud posture validation', 'Remediation playbooks'],
    pricing: '₹15–30L',
    duration: '2–4 weeks',
    icon: CloudCog
  },
  {
    key: 'redteam',
    title: 'Red Team Exercises',
    description:
      'Objective-driven offensive campaigns that emulate advanced persistent threat behaviors against enterprise environments.',
    features: ['Full kill-chain simulation', 'Detection engineering insights', 'Board-ready impact narrative'],
    pricing: '₹25–50L',
    duration: '4–6 weeks',
    icon: Swords
  }
];

const caseStudies = [
  {
    title: 'Enterprise Telecom Attack Surface Reduction',
    industry: 'Telecom',
    challenge: 'Legacy internet-facing apps and fragmented controls created critical exploitable pathways.',
    result: '87 vulnerabilities identified (40% critical).',
    impact: 'Security resilience improved by 35% in one remediation cycle.',
    metrics: ['87 vulnerabilities', '40% critical', '35% posture lift']
  },
  {
    title: 'Gen-AI Platform Abuse Simulation',
    industry: 'Gen-AI',
    challenge: 'Fast shipping cycles introduced prompt injection and sensitive context leakage vectors.',
    result: '12 prompt injection vectors identified and validated.',
    impact: 'Prevented potential data breach through control redesign and safety guardrail tuning.',
    metrics: ['12 injection paths', '0 breach incidents', 'Rapid control redesign']
  },
  {
    title: 'Fintech Multi-Cloud Offensive Security Program',
    industry: 'Fintech',
    challenge: 'Multi-cloud complexity and IAM sprawl elevated operational and compliance risk.',
    result: 'Comprehensive multi-cloud security assessment with exploit validation.',
    impact: 'Achieved 60% risk reduction and accelerated audit readiness.',
    metrics: ['60% risk reduction', '3 cloud stacks', 'Audit readiness uplift']
  }
];

const testimonials = [
  {
    quote: 'ThreatVet revealed critical vulnerabilities our automated stack never surfaced.',
    author: 'CISO, Telecom Enterprise'
  },
  {
    quote: 'Incredibly thorough assessment with executive clarity and deeply actionable remediation paths.',
    author: 'VP Engineering, Gen-AI Platform'
  },
  {
    quote: 'Their team understands compliance deeply while still thinking like real attackers.',
    author: 'Compliance Officer, Fintech Firm'
  }
];

export default function Home() {
  const [activeService, setActiveService] = useState(services[0]);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const trustPoints = useMemo(
    () => [
      { label: 'Assessments', value: '50+' },
      { label: 'Enterprise Clients', value: '10+' },
      { label: 'Experience', value: '8yrs' }
    ],
    []
  );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string } = {};
    if (!form.name.trim()) nextErrors.name = 'Name is required.';
    if (!form.email.trim()) nextErrors.email = 'Email is required.';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Enter a valid email.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10 grid-overlay opacity-30" />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_50%_20%,rgba(0,240,255,0.15),transparent_55%)]" />

      <header className="fixed top-0 z-50 w-full border-b border-cyan-500/20 bg-slate-950/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <button className="flex items-center gap-3" onClick={() => setMobileMenu(false)}>
            <div className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 p-2">
              <Shield className="h-5 w-5 text-cyan-300" />
            </div>
            <div>
              <p className="font-semibold tracking-wide">ThreatVet</p>
              <p className="text-xs text-slate-400">Guardians of your digital realm</p>
            </div>
          </button>

          <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            {['Services', 'Cases', 'About', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="transition hover:text-cyan-300">
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button className="cyan-button hidden md:block" onClick={() => setShowModal(true)}>
              Get Assessment
            </button>
            <button onClick={() => setMobileMenu((p) => !p)} className="rounded-lg border border-cyan-500/30 p-2 md:hidden">
              {mobileMenu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {mobileMenu && (
          <div className="border-t border-cyan-500/20 bg-slate-950/95 p-4 md:hidden">
            <div className="space-y-2">
              {['Services', 'Cases', 'About', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block rounded-lg px-3 py-2 text-slate-300 hover:bg-cyan-500/10"
                  onClick={() => setMobileMenu(false)}
                >
                  {item}
                </a>
              ))}
              <button className="cyan-button mt-3 w-full" onClick={() => setShowModal(true)}>
                Get Assessment
              </button>
            </div>
          </div>
        )}
      </header>

      <section className="mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-6 pb-20 pt-36 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-1 text-xs uppercase tracking-[0.18em] text-cyan-200">
            <Activity className="h-4 w-4" /> Offensive Security Consulting
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl">
            Threat Detection & <span className="text-cyan-300">Penetration Testing</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-300">
            Enterprise-grade offensive security, AI/ML risk validation, and adversary-focused testing built to uncover
            what automated scans and average assessments miss.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button className="cyan-button" onClick={() => setShowModal(true)}>
              Start Assessment
            </button>
            <a href="#services" className="rounded-xl border border-cyan-400/30 px-6 py-3 font-medium text-cyan-200">
              View Services
            </a>
          </div>
          <div className="mt-10 grid max-w-md grid-cols-3 gap-3">
            {trustPoints.map((item) => (
              <div key={item.label} className="cyber-card rounded-xl p-4 text-center">
                <p className="text-2xl font-semibold text-cyan-300">{item.value}</p>
                <p className="text-xs uppercase tracking-wide text-slate-400">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
          <ThreatScene />
        </motion.div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="text-3xl font-semibold md:text-4xl">Core Security Services</h2>
        <p className="mt-4 max-w-3xl text-slate-300">Focused engagements designed for enterprise risk leaders and security engineering teams.</p>

        <div className="mt-8 flex flex-wrap gap-3">
          {services.map((service) => {
            const Icon = service.icon;
            const active = service.key === activeService.key;
            return (
              <button
                key={service.key}
                onClick={() => setActiveService(service)}
                className={`rounded-xl border px-4 py-3 text-left transition ${
                  active
                    ? 'border-cyan-300 bg-cyan-400/10 text-cyan-200 shadow-glow'
                    : 'border-cyan-500/20 bg-slate-900/40 text-slate-300 hover:border-cyan-300/50'
                }`}
              >
                <Icon className="mb-2 h-5 w-5" />
                <span className="text-sm font-medium">{service.title}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          key={activeService.key}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="cyber-card mt-6 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-semibold text-cyan-200">{activeService.title}</h3>
          <p className="mt-3 max-w-3xl text-slate-300">{activeService.description}</p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {activeService.features.map((feature) => (
              <div key={feature} className="rounded-xl border border-cyan-400/15 bg-slate-950/60 p-4 text-sm text-slate-300">
                <CheckCircle2 className="mb-2 h-4 w-4 text-cyan-300" />
                {feature}
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-300">
            <span className="rounded-lg border border-cyan-400/20 px-3 py-2">Pricing: {activeService.pricing}</span>
            <span className="rounded-lg border border-cyan-400/20 px-3 py-2">Duration: {activeService.duration}</span>
          </div>
        </motion.div>
      </section>

      <section id="cases" className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="text-3xl font-semibold md:text-4xl">Enterprise Case Studies</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {caseStudies.map((study) => (
            <article key={study.title} className="group cyber-card rounded-2xl p-6 transition hover:border-cyan-300/70 hover:shadow-glow">
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">{study.industry}</span>
              <h3 className="mt-4 text-xl font-semibold">{study.title}</h3>
              <p className="mt-3 text-sm text-slate-300"><strong>Challenge:</strong> {study.challenge}</p>
              <p className="mt-2 text-sm text-slate-300"><strong>Result:</strong> {study.result}</p>
              <p className="mt-2 text-sm text-slate-300"><strong>Impact:</strong> {study.impact}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {study.metrics.map((metric) => (
                  <span key={metric} className="rounded-md border border-cyan-500/20 px-2 py-1 text-xs text-cyan-200">
                    {metric}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-20">
        <div className="cyber-card rounded-3xl p-8 md:p-12">
          <h2 className="text-3xl font-semibold md:text-4xl">Why ThreatVet</h2>
          <p className="mt-4 max-w-4xl text-slate-300">
            We combine a real attacker mindset with consulting-grade delivery standards to give security leaders evidence-based clarity, high-confidence decisions, and remediation roadmaps that engineering teams can execute immediately.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              'Real attacker mindset',
              'Manual deep-dive testing',
              'AI/ML security expertise',
              'Enterprise reporting standards',
              'Actionable remediation guidance',
              'Consulting-grade delivery quality'
            ].map((point) => (
              <div key={point} className="rounded-xl border border-cyan-400/20 bg-slate-950/70 p-4 text-sm text-slate-200">
                <CheckCircle2 className="mb-2 h-4 w-4 text-cyan-300" />
                {point}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="text-3xl font-semibold md:text-4xl">Enterprise Testimonials</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.author} className="cyber-card rounded-2xl p-6">
              <div className="mb-4 flex gap-1 text-cyan-300">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-cyan-300" />)}</div>
              <p className="text-slate-200">“{t.quote}”</p>
              <p className="mt-4 text-sm text-slate-400">{t.author}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 pb-24 pt-10">
        <div className="relative overflow-hidden rounded-3xl border border-cyan-400/25 bg-gradient-to-r from-slate-900 to-slate-800 p-10 shadow-glow">
          <div className="absolute -right-24 -top-24 h-56 w-56 rounded-full bg-cyan-400/20 blur-3xl" />
          <h2 className="text-3xl font-semibold md:text-5xl">Ready to Secure Your Infrastructure?</h2>
          <p className="mt-4 max-w-3xl text-slate-300">
            Engage ThreatVet for advanced offensive security, AI/ML testing, and enterprise-grade risk validation.
          </p>
          <button className="cyan-button mt-8" onClick={() => setShowModal(true)}>
            Get Assessment
          </button>
        </div>
      </section>

      <footer className="border-t border-cyan-500/20 bg-slate-950/90">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 md:grid-cols-4">
          <div>
            <p className="text-lg font-semibold">ThreatVet</p>
            <p className="mt-2 text-sm text-slate-400">Guardians of your digital realm</p>
          </div>
          <FooterColumn title="Services" links={['VAPT', 'AI/ML Security', 'DevSecOps', 'Red Teaming']} />
          <FooterColumn title="Company" links={['About', 'Cases', 'Contact', 'Careers']} />
          <FooterColumn title="Resources" links={['Insights', 'Privacy', 'Legal', 'Security']} />
        </div>
        <div className="border-t border-cyan-500/10 py-5 text-center text-xs text-slate-500">© {new Date().getFullYear()} ThreatVet. All rights reserved.</div>
      </footer>

      {showModal && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-cyan-400/30 bg-slate-900/95 p-6 shadow-[0_0_50px_rgba(0,217,255,0.25)]">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h3 className="text-2xl font-semibold">Request an Assessment</h3>
                <p className="text-sm text-slate-400">Speak to ThreatVet’s offensive security experts.</p>
              </div>
              <button onClick={() => setShowModal(false)} className="rounded-lg border border-cyan-400/30 p-2">
                <X className="h-4 w-4" />
              </button>
            </div>

            {submitted ? (
              <div className="rounded-xl border border-cyan-400/25 bg-cyan-500/10 p-6 text-center">
                <CheckCircle2 className="mx-auto mb-3 h-8 w-8 text-cyan-200" />
                <p className="font-medium text-cyan-100">Thank you. Your request has been submitted.</p>
                <p className="mt-2 text-sm text-slate-300">Our team will contact you shortly.</p>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={onSubmit}>
                <InputField
                  label="Name"
                  required
                  value={form.name}
                  onChange={(v) => setForm((p) => ({ ...p, name: v }))}
                  error={errors.name}
                />
                <InputField
                  label="Email"
                  required
                  value={form.email}
                  onChange={(v) => setForm((p) => ({ ...p, email: v }))}
                  error={errors.email}
                />
                <InputField label="Company" value={form.company} onChange={(v) => setForm((p) => ({ ...p, company: v }))} />
                <label className="block text-sm text-slate-300">
                  Message
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    className="mt-1 w-full rounded-xl border border-cyan-400/20 bg-slate-950/80 px-3 py-2 text-slate-100 outline-none ring-cyan-300 focus:ring"
                  />
                </label>
                <button className="cyan-button w-full">Submit Request</button>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <p className="text-sm font-semibold text-cyan-200">{title}</p>
      <ul className="mt-3 space-y-2 text-sm text-slate-400">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="transition hover:text-cyan-300">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function InputField({
  label,
  value,
  onChange,
  error,
  required
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
}) {
  return (
    <label className="block text-sm text-slate-300">
      {label} {required && <span className="text-cyan-200">*</span>}
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-xl border border-cyan-400/20 bg-slate-950/80 px-3 py-2 text-slate-100 outline-none ring-cyan-300 focus:ring"
      />
      {error ? <span className="mt-1 block text-xs text-rose-300">{error}</span> : null}
    </label>
  );
}
