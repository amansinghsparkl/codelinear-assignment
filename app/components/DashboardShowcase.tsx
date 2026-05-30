"use client";
import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

const features = [
  "Customer On-Boarding",
  "Managing Deposits",
  "CRM Activities",
  "Product Configuration",
];

export default function DashboardShowcase() {
  return (
    <section className="bg-dark-bg py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Dashboard Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="grid md:grid-cols-2 gap-6">
            {/* Weekly Sumup Card */}
            <div className="bg-white rounded-2xl p-6 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
                      <span className="text-white text-[8px] font-bold">CB7</span>
                    </div>
                    <span className="text-dark-bg font-semibold text-sm">Weekly sumup</span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <span className="text-[10px] text-green-600 bg-green-50 px-2 py-0.5 rounded-full font-medium">+284.71</span>
                </div>
              </div>
              {/* Mini chart */}
              <div className="flex items-end gap-1 h-20 mb-3">
                {[35, 50, 25, 60, 45, 70, 55, 40, 65, 50, 75, 55].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t" style={{ height: `${h}%`, background: i > 8 ? '#2563EB' : '#E2E8F0' }} />
                ))}
              </div>
              {/* Stats row */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Total", value: "$3,450", color: "text-dark-bg" },
                  { label: "Spent", value: "$892", color: "text-red-500" },
                  { label: "Saved", value: "$1,230", color: "text-green-600" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center p-2 bg-gray-50 rounded-lg">
                    <p className="text-[10px] text-text-light-muted">{stat.label}</p>
                    <p className={`text-sm font-bold ${stat.color}`}>{stat.value}</p>
                  </div>
                ))}
              </div>
              {/* Transaction rows */}
              <div className="mt-4 space-y-2">
                {[
                  { name: "Transaction fee", amount: "-$12.00", type: "Debit" },
                  { name: "Salary deposit", amount: "+$3,200", type: "Credit" },
                ].map((tx) => (
                  <div key={tx.name} className="flex items-center justify-between py-2 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${tx.type === "Credit" ? "bg-green-500" : "bg-red-400"}`} />
                      <span className="text-xs text-text-light-muted">{tx.name}</span>
                    </div>
                    <span className={`text-xs font-semibold ${tx.type === "Credit" ? "text-green-600" : "text-red-500"}`}>{tx.amount}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* AML Dashboard Card */}
            <div className="bg-white rounded-2xl p-6 shadow-xl">
              <h4 className="text-dark-bg font-semibold text-sm mb-4">AML Dashboard</h4>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-[10px] text-text-light-muted">Total Alerts</p>
                  <p className="text-2xl font-bold text-red-500">450</p>
                  <p className="text-[9px] text-text-light-muted">Active Investigation (B)</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-[10px] text-text-light-muted">Pending</p>
                  <p className="text-2xl font-bold text-green-600">3</p>
                  <p className="text-[9px] text-text-light-muted">Filing Pending for 30+ - Finance</p>
                </div>
              </div>
              {/* Donut + Bar chart row */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-gray-50 rounded-xl p-3 flex items-center justify-center">
                  <div className="relative w-20 h-20">
                    <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                      <circle cx="18" cy="18" r="14" fill="none" stroke="#E2E8F0" strokeWidth="3" />
                      <circle cx="18" cy="18" r="14" fill="none" stroke="#2563EB" strokeWidth="3" strokeDasharray="40 60" strokeLinecap="round" />
                      <circle cx="18" cy="18" r="14" fill="none" stroke="#F59E0B" strokeWidth="3" strokeDasharray="25 75" strokeDashoffset="-40" strokeLinecap="round" />
                      <circle cx="18" cy="18" r="14" fill="none" stroke="#10B981" strokeWidth="3" strokeDasharray="20 80" strokeDashoffset="-65" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 flex items-end gap-1.5 pb-4">
                  {[40, 60, 35, 75, 55, 45].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t" style={{ height: `${h}%`, background: i % 2 === 0 ? '#2563EB' : '#F59E0B' }} />
                  ))}
                </div>
              </div>
              {/* AML Report Table */}
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-[10px] font-semibold text-dark-bg mb-2">AML Report</p>
                <div className="overflow-hidden">
                  <div className="grid grid-cols-5 gap-1 text-[8px] font-semibold text-text-light-muted border-b border-gray-200 pb-1 mb-1">
                    <span>Alert ID</span><span>Date</span><span>Status</span><span>Risk</span><span>Amount</span>
                  </div>
                  {[1, 2, 3].map((row) => (
                    <div key={row} className="grid grid-cols-5 gap-1 text-[8px] text-text-light-muted py-1 border-b border-gray-100">
                      <span>A-{row}001</span>
                      <span>01/0{row}/2023</span>
                      <span className="text-amber-500">Review</span>
                      <span className={row === 1 ? "text-red-500" : "text-green-600"}>{row === 1 ? "High" : "Low"}</span>
                      <span>${(row * 15000).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Feature checkmarks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {features.map((feat, i) => (
            <div key={feat} className="flex items-center gap-3 bg-dark-card border border-dark-border rounded-xl px-5 py-4">
              <CheckCircle2 size={18} className="text-primary shrink-0" />
              <span className="text-white text-sm font-medium">{feat}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
