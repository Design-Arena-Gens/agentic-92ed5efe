"use client";
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { Logo } from '@/components/Logo';
import { SecureButton } from '@/components/SecureButton';
const VaultOrb = dynamic(() => import('@/components/VaultOrb').then(m => m.VaultOrb), { ssr: false });

function Section(
  {
    children,
    className = '',
    ...props
  }: React.HTMLAttributes<HTMLElement> & { children: React.ReactNode; className?: string }
) {
  return (
    <section {...props} className={`mx-auto w-full max-w-6xl px-6 ${className}`}>
      {children}
    </section>
  );
}

export default function Page() {
  return (
    <main>
      {/* Top Bar */}
      <div className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-base-950/50">
        <Section className="flex items-center justify-between py-4">
          <Logo />
          <nav className="hidden items-center gap-8 text-sm text-base-300 md:flex">
            <a href="#platform" className="hover:text-base-100 transition-colors">Platform</a>
            <a href="#security" className="hover:text-base-100 transition-colors">Security</a>
            <a href="#mandate" className="hover:text-base-100 transition-colors">Mandate</a>
          </nav>
          <SecureButton>Request Access</SecureButton>
        </Section>
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      {/* Hero */}
      <Section className="relative grid grid-cols-1 items-center gap-10 py-16 md:grid-cols-2 md:py-24">
        <div className="absolute inset-0 -z-10">
          <video
            className="h-full w-full object-cover opacity-15"
            autoPlay
            muted
            loop
            playsInline
            poster="data:image/gif;base64,R0lGODlhAQABAAAAACw="
            src="https://storage.googleapis.com/coverr-main/mp4/Mt_Baker.mp4"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-base-950 via-base-950/60 to-transparent" />
        </div>
        <div className="space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-semibold leading-tight text-base-50 md:text-5xl"
          >
            Timeless confidence for modern wealth
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="max-w-xl text-base-300"
          >
            Accrue Flow is a digital private bank. Discreet. Authoritative. Built on objective
            truth. Every interaction is designed to earn trust.
          </motion.p>
          <div className="flex items-center gap-4 pt-2">
            <SecureButton>Open Private Account</SecureButton>
            <a href="#security" className="text-sm text-base-300 underline decoration-white/20 underline-offset-4 hover:text-base-100">
              Learn about our security
            </a>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-6 rounded-xl border border-white/10 bg-white/5 p-4">
            <div>
              <div className="text-2xl font-semibold text-base-100">99.99%</div>
              <div className="text-xs text-base-400">Platform uptime</div>
            </div>
            <div>
              <div className="text-2xl font-semibold text-base-100">SOC 2</div>
              <div className="text-xs text-base-400">Type II audited</div>
            </div>
            <div>
              <div className="text-2xl font-semibold text-base-100">AES-256</div>
              <div className="text-xs text-base-400">At-rest encryption</div>
            </div>
          </div>
        </div>
        <VaultOrb />
      </Section>

      {/* Platform */}
      <Section className="space-y-10 py-20" id="platform">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            {
              title: 'Clarity by design',
              body: 'Every view reveals the signal. No noise, no clutter?just the next right decision.',
            },
            {
              title: 'Institutional-grade controls',
              body: 'Dual authorization, tamper-evident ledgers, and policy-based limits by default.',
            },
            {
              title: 'Seamless execution',
              body: 'Wire, custody, and allocations unified in one secure flow.',
            },
          ].map((card) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/0 p-6 shadow-soft-card"
            >
              <div className="mb-3 h-[1px] w-12 bg-gradient-to-r from-sky-400/80 to-transparent" />
              <h3 className="mb-2 text-lg font-medium text-base-100">{card.title}</h3>
              <p className="text-sm text-base-300">{card.body}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Security */}
      <Section className="space-y-8 py-20" id="security">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-semibold text-base-100">Security as a product</h2>
          <div className="text-xs text-base-400">Audited ? Encrypted ? Observability</div>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 p-6">
            <h3 className="mb-2 text-base font-medium text-base-200">Defense-in-depth</h3>
            <p className="text-sm text-base-300">
              Layered controls across identity, network, and data ensure that no single fault
              compromises safety. Every action leaves a trace?by design.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 p-6">
            <h3 className="mb-2 text-base font-medium text-base-200">Proven cryptography</h3>
            <p className="text-sm text-base-300">
              Keys are hardware-backed. Data at rest uses AES?256; in transit, TLS 1.3 with forward
              secrecy.
            </p>
          </div>
        </div>
      </Section>

      {/* Mandate */}
      <Section className="space-y-6 py-20" id="mandate">
        <h2 className="text-2xl font-semibold text-base-100">The mandate: motion & depth</h2>
        <p className="max-w-3xl text-base-300">
          We integrate subtle motion, considered depth, and 3D affordances to communicate precision
          and calm competence. The interface feels inevitable?not loud.
        </p>
        <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-white/0 p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {['Measured motion', 'Physicality', 'Discretion'].map((k) => (
              <div key={k} className="space-y-2">
                <div className="h-[1px] w-10 bg-gradient-to-r from-sky-400/80 to-transparent" />
                <div className="text-sm font-medium text-base-100">{k}</div>
                <div className="text-xs text-base-400">
                  Each micro-interaction earns confidence. Nothing superfluous.
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Footer */}
      <div className="mt-10 border-t border-white/10">
        <Section className="flex flex-col items-center justify-between gap-4 py-10 text-xs text-base-400 md:flex-row">
          <Logo className="opacity-70" />
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-base-100">Terms</a>
            <a href="#" className="hover:text-base-100">Privacy</a>
            <a href="#" className="hover:text-base-100">Security</a>
          </div>
          <div>? {new Date().getFullYear()} Accrue Flow</div>
        </Section>
      </div>
    </main>
  );
}
