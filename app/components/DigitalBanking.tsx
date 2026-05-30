"use client";
import { motion } from "motion/react";
import { CheckCircle2, ArrowRight } from "lucide-react";

/* ---- Phone Mockup Shell ---- */
function PhoneMockup({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto w-[240px] sm:w-[260px]">
      <div className="bg-dark-bg rounded-[2rem] p-2 shadow-2xl shadow-black/30 border border-dark-border">
        {/* Notch */}
        <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-20 h-5 bg-dark-bg rounded-b-xl z-10" />
        <div className="bg-dark-card rounded-[1.6rem] overflow-hidden">{children}</div>
      </div>
    </div>
  );
}

/* ---- Transaction Screen ---- */
function TransactionScreen() {
  return (
    <div className="p-5 pt-8 min-h-[400px]">
      <p className="text-text-muted text-[10px] mb-1">Main Wallet</p>
      <p className="text-white font-bold text-2xl mb-4">$8,295.00 <span className="text-text-muted text-xs font-normal">USD</span></p>
      {/* Mini chart */}
      <div className="flex items-end gap-1.5 h-24 mb-4 px-1">
        {[30, 45, 25, 55, 40, 65, 50, 35, 60, 48, 70, 55].map((h, i) => (
          <div key={i} className="flex-1 rounded-t transition-all" style={{ height: `${h}%`, background: i >= 9 ? '#2563EB' : 'rgba(37,99,235,0.2)' }} />
        ))}
      </div>
      <div className="flex justify-between text-[9px] text-text-muted mb-5 px-1">
        {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map(m => <span key={m}>{m}</span>)}
      </div>
      {/* Balance cards */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="bg-dark-bg rounded-xl p-3">
          <div className="flex items-center gap-1 mb-1"><span className="text-green-400 text-[10px]">↗</span><span className="text-text-muted text-[9px]">Income</span></div>
          <p className="text-white font-bold text-sm">$483.00</p>
        </div>
        <div className="bg-dark-bg rounded-xl p-3">
          <div className="flex items-center gap-1 mb-1"><span className="text-red-400 text-[10px]">↙</span><span className="text-text-muted text-[9px]">Expense</span></div>
          <p className="text-white font-bold text-sm">$453.00</p>
        </div>
      </div>
      {/* Recent activity */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <p className="text-white text-xs font-semibold">Recent activity</p>
          <div className="flex gap-1">
            {["This Day", "This Week", "This Month"].map((tab, i) => (
              <span key={tab} className={`text-[8px] px-2 py-1 rounded-full ${i === 1 ? "bg-primary text-white" : "text-text-muted"}`}>{tab}</span>
            ))}
          </div>
        </div>
        {[
          { name: "Mr. John - Wells", desc: "Transfer", amount: "-$91", color: "text-red-400", avatar: "J" },
          { name: "Frank George - Salary", desc: "Credited", amount: "+$291", color: "text-green-400", avatar: "F" },
        ].map((tx) => (
          <div key={tx.name} className="flex items-center justify-between py-2.5 border-b border-dark-border/50">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">{tx.avatar}</div>
              <div>
                <p className="text-white text-[11px] font-medium">{tx.name}</p>
                <p className="text-text-muted text-[9px]">{tx.desc}</p>
              </div>
            </div>
            <span className={`text-sm font-bold ${tx.color}`}>{tx.amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---- Sub-sections data ---- */
const sections = [
  {
    title: "Digital banking out-of-the-box",
    subtitle: "N7 helps your Financial Institution to evolve from the obsolete systems and legacy infrastructure. Our digital banking platform is designed to transform customer experience.",
    cta: "REQUEST DEMO",
    features: null,
    checklist: [
      "Pre-Integrated Solution for Regulation",
      "Fully Compliant With Regulation",
      "Digitally Connected Core",
    ],
    checklistTitle: "Fully compliant with regulatory requirement",
    phoneContent: "transaction",
    reverse: false,
  },
  {
    title: "No legacy IT features",
    subtitle: "Our full cloud banking solution and deployment approach is built to financial institutions allow banks and fintechs to modernize their banking system by creating a clear, modular architecture.",
    cta: null,
    features: [
      "Industry's 1st Settings-st API",
      "Exclusive User Experience",
      "Cloud native With lower TCO",
    ],
    checklist: null,
    checklistTitle: null,
    phoneContent: "insights",
    reverse: true,
  },
  {
    title: "A complete cloud-based core banking",
    subtitle: "Our next-gen cloud-native banking platform enables financial institutions to launch modern products and services at unprecedented speed.",
    cta: "LEARN MORE",
    features: null,
    checklist: null,
    checklistTitle: null,
    phoneContent: "profile",
    reverse: false,
  },
];

export default function DigitalBanking() {
  return (
    <section className="bg-light-bg py-20 lg:py-28" id="digital-banking">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-24">
        {sections.map((sec, idx) => (
          <motion.div
            key={sec.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${sec.reverse ? "lg:[direction:rtl]" : ""}`}
          >
            {/* Text content */}
            <div className={sec.reverse ? "lg:[direction:ltr]" : ""}>
              <h2 className="text-3xl sm:text-4xl font-bold text-dark-bg leading-tight tracking-tight">
                {sec.title}
              </h2>
              <p className="mt-4 text-text-light-muted text-base leading-relaxed">
                {sec.subtitle}
              </p>

              {sec.cta && (
                <a href="#" className="mt-6 inline-flex items-center px-7 py-3.5 bg-gradient-to-r from-primary to-blue-500 text-white text-[11px] tracking-[0.15em] font-semibold rounded-full hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5">
                  {sec.cta}
                </a>
              )}

              {sec.checklistTitle && (
                <div className="mt-8">
                  <p className="text-dark-bg font-semibold text-sm mb-3">{sec.checklistTitle}</p>
                  <ul className="space-y-2.5">
                    {sec.checklist!.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-text-light-muted text-sm">
                        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <div className="w-2 h-2 rounded-full bg-primary" />
                        </div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {sec.features && (
                <ul className="mt-6 space-y-3">
                  {sec.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-3 text-text-light-muted text-sm">
                      <CheckCircle2 size={18} className="text-primary shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Phone mockup */}
            <div className={`flex justify-center ${sec.reverse ? "lg:[direction:ltr]" : ""}`}>
              <PhoneMockup>
                {sec.phoneContent === "transaction" && <TransactionScreen />}
                {sec.phoneContent === "insights" && <InsightsScreen />}
                {sec.phoneContent === "profile" && <ProfileScreen />}
              </PhoneMockup>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---- Insights Screen ---- */
function InsightsScreen() {
  return (
    <div className="p-5 pt-8 min-h-[400px]">
      <p className="text-text-muted text-[10px] mb-1">Insights</p>
      <p className="text-white font-bold text-xl mb-4">$8,295.00 <span className="text-text-muted text-xs font-normal">USD</span></p>
      {/* Bar chart */}
      <div className="bg-dark-bg rounded-xl p-4 mb-4">
        <div className="flex items-end justify-between h-28 gap-2">
          {[
            { label: "Mon", h: 60, active: false },
            { label: "Tue", h: 80, active: false },
            { label: "Wed", h: 45, active: false },
            { label: "Thu", h: 90, active: true },
            { label: "Fri", h: 50, active: false },
            { label: "Sat", h: 70, active: false },
          ].map((bar) => (
            <div key={bar.label} className="flex flex-col items-center gap-1 flex-1">
              <div className={`w-full rounded-t-md ${bar.active ? "bg-primary" : "bg-primary/20"}`} style={{ height: `${bar.h}%` }} />
              <span className="text-[8px] text-text-muted">{bar.label}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Spending categories */}
      <p className="text-white text-xs font-semibold mb-3">Spending</p>
      {[
        { cat: "Food & Drinks", amount: "$234", pct: 35, color: "bg-orange-400" },
        { cat: "Shopping", amount: "$180", pct: 28, color: "bg-primary" },
        { cat: "Transport", amount: "$95", pct: 15, color: "bg-green-400" },
        { cat: "Entertainment", amount: "$65", pct: 10, color: "bg-purple-400" },
      ].map((item) => (
        <div key={item.cat} className="mb-3">
          <div className="flex justify-between text-[10px] mb-1">
            <span className="text-text-muted">{item.cat}</span>
            <span className="text-white font-medium">{item.amount}</span>
          </div>
          <div className="h-1.5 bg-dark-bg rounded-full overflow-hidden">
            <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.pct}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---- Profile Screen ---- */
function ProfileScreen() {
  return (
    <div className="p-5 pt-8 min-h-[400px]">
      <div className="text-center mb-6">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent mx-auto mb-3 flex items-center justify-center">
          <span className="text-white text-xl font-bold">TK</span>
        </div>
        <p className="text-white font-semibold text-base">Toni Kross</p>
        <p className="text-text-muted text-[10px]">Professional Footballer</p>
      </div>
      {/* Menu items */}
      <div className="space-y-1">
        {[
          { icon: "👤", label: "Profile setting" },
          { icon: "⚙️", label: "Settings" },
          { icon: "💬", label: "Support" },
          { icon: "🚪", label: "Sign out" },
        ].map((item) => (
          <div key={item.label} className="flex items-center justify-between py-3.5 px-3 rounded-xl hover:bg-dark-bg/50 transition-colors cursor-pointer group">
            <div className="flex items-center gap-3">
              <span className="text-sm">{item.icon}</span>
              <span className="text-white text-sm">{item.label}</span>
            </div>
            <ArrowRight size={14} className="text-text-muted group-hover:text-white transition-colors" />
          </div>
        ))}
      </div>
      {/* Bottom nav */}
      <div className="mt-6 flex justify-around py-3 border-t border-dark-border/50">
        {["🏠", "💳", "📊", "👤"].map((icon, i) => (
          <span key={i} className={`text-lg cursor-pointer ${i === 3 ? "opacity-100" : "opacity-40"}`}>{icon}</span>
        ))}
      </div>
    </div>
  );
}
