export default function AnalyticsPage() {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
      {/* Page Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold headline-font text-on-surface tracking-tight font-headline">
            Class Analytics
          </h1>
          <p className="text-on-surface-variant text-sm mt-1">
            Cohort: Spring 2024 • Section A-12
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-high text-on-surface-variant font-semibold text-sm hover:bg-surface-container-highest transition-colors">
            <span className="material-symbols-outlined text-lg">
              file_download
            </span>
            Export Report
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-white font-semibold text-sm hover:shadow-lg hover:shadow-primary/20 transition-all">
            <span className="material-symbols-outlined text-lg">
              calendar_month
            </span>
            Term Filter
          </button>
        </div>
      </div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-12 gap-8">
        {/* AI Insights Panel (Bento Style Wide) */}
        <div className="col-span-12 lg:col-span-8 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 border border-white/40 shadow-sm relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white">
              <span className="material-symbols-outlined">auto_awesome</span>
            </div>
            <h2 className="text-xl font-bold font-headline text-primary">
              AI Academic Insights
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 relative z-10">
            {/* Insight 1 */}
            <div className="bg-white/60 backdrop-blur-md rounded-xl p-5 border border-white flex gap-4 hover:shadow-md transition-shadow">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-error/10 text-error flex items-center justify-center">
                <span className="material-symbols-outlined">trending_down</span>
              </div>
              <div>
                <p className="text-xs font-bold text-error uppercase tracking-wider mb-1">
                  Attention Required
                </p>
                <p className="text-on-surface font-semibold text-base leading-snug">
                  60% of students are weak in Unit 3: Advanced Thermodynamics
                </p>
                <button className="mt-3 text-primary text-xs font-bold flex items-center gap-1 hover:underline">
                  Schedule Revision Session{" "}
                  <span className="material-symbols-outlined text-sm">
                    chevron_right
                  </span>
                </button>
              </div>
            </div>
            {/* Insight 2 */}
            <div className="bg-white/60 backdrop-blur-md rounded-xl p-5 border border-white flex gap-4 hover:shadow-md transition-shadow">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center">
                <span className="material-symbols-outlined">trending_up</span>
              </div>
              <div>
                <p className="text-xs font-bold text-secondary uppercase tracking-wider mb-1">
                  Success Metric
                </p>
                <p className="text-on-surface font-semibold text-base leading-snug">
                  Improving trend in Practical Labs (+14% vs. prev. month)
                </p>
                <button className="mt-3 text-primary text-xs font-bold flex items-center gap-1 hover:underline">
                  View Detailed Stats{" "}
                  <span className="material-symbols-outlined text-sm">
                    chevron_right
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Pass/Fail Gauge */}
        <div className="col-span-12 lg:col-span-4 bg-surface-container-lowest rounded-2xl p-8 flex flex-col items-center justify-center shadow-sm">
          <h3 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant mb-6 self-start">
            Pass/Fail Ratio
          </h3>
          <div className="relative w-48 h-48 flex items-center justify-center">
            {/* Svg Gauge */}
            <svg className="w-full h-full transform -rotate-90">
              <circle
                className="text-surface-container-high"
                cx="96"
                cy="96"
                fill="transparent"
                r="80"
                stroke="currentColor"
                strokeWidth="14"
              ></circle>
              <circle
                className="text-primary rounded-full"
                cx="96"
                cy="96"
                fill="transparent"
                r="80"
                stroke="currentColor"
                strokeDasharray="502.4"
                strokeDashoffset="75.36"
                strokeWidth="14"
              ></circle>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-extrabold font-headline text-on-surface">
                85%
              </span>
              <span className="text-xs font-semibold text-on-surface-variant uppercase">
                Pass Rate
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 w-full mt-8 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">34</p>
              <p className="text-[10px] text-on-surface-variant font-bold uppercase">
                Passed
              </p>
            </div>
            <div className="text-center border-l border-surface-container">
              <p className="text-2xl font-bold text-error">06</p>
              <p className="text-[10px] text-on-surface-variant font-bold uppercase">
                Failed
              </p>
            </div>
          </div>
        </div>

        {/* Subject Performance Bar Chart (Asymmetric Layout) */}
        <div className="col-span-12 bg-surface-container-lowest rounded-3xl p-8 shadow-sm">
          <div className="flex justify-between items-start mb-10">
            <div>
              <h3 className="text-xl font-bold font-headline text-on-surface">
                Subject Average Scores
              </h3>
              <p className="text-sm text-on-surface-variant">
                Comparative performance across key academic modules
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-primary"></span>
                <span className="text-xs font-medium text-on-surface-variant">
                  Class Avg
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-surface-container-high"></span>
                <span className="text-xs font-medium text-on-surface-variant">
                  Institution Avg
                </span>
              </div>
            </div>
          </div>
          <div className="space-y-8">
            {/* Mathematics */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold font-headline">
                <span>Mathematics &amp; Logic</span>
                <span className="text-primary">92%</span>
              </div>
              <div className="relative h-4 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="absolute top-0 left-0 h-full bg-primary rounded-full w-[92%] transition-all"></div>
              </div>
            </div>
            {/* Applied Physics */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold font-headline">
                <span>Applied Physics</span>
                <span className="text-primary">78%</span>
              </div>
              <div className="relative h-4 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="absolute top-0 left-0 h-full bg-primary rounded-full w-[78%] transition-all"></div>
              </div>
            </div>
            {/* Comp Architecture */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold font-headline">
                <span>Computer Architecture</span>
                <span className="text-primary">64%</span>
              </div>
              <div className="relative h-4 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="absolute top-0 left-0 h-full bg-primary rounded-full w-[64%] transition-all"></div>
              </div>
            </div>
            {/* Technical Ethics */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold font-headline">
                <span>Technical Ethics</span>
                <span className="text-primary">88%</span>
              </div>
              <div className="relative h-4 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="absolute top-0 left-0 h-full bg-primary rounded-full w-[88%] transition-all"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Student Distribution Bento Cards */}
        <div className="col-span-12 md:col-span-4 bg-surface-container-low rounded-2xl p-6 flex flex-col justify-between">
          <h4 className="text-xs font-bold text-secondary uppercase tracking-widest mb-4">
            Top Performers
          </h4>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                alt="Student 1"
                className="w-10 h-10 rounded-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOzk6WbyoDJMipHNh1pZxDuodO2arJBRR1Uhg_yS51sEWM_1w9qcLTTSeEoqsT5u5W1d1tLPOpcFp2WSGoQrwNNamK0zWp1cuT_pFSRwyc5B52KqQ3s-sYrPfhGyfP30_jyk6cZanhDhU5tBzVBFaY1ZqshmUSzMJX1fYZtPnqXX8eLqHRYeXf3iR6Zfb7BuckCDMdLayOjED85RUL6KJ0-bUK_ZH10UOsSola1ut0eCmIVaSM11Xo_TkCNYrb6YyKpjs0DrVv5rw"
              />
              <div className="flex-1">
                <p className="text-sm font-bold">Liam Henderson</p>
                <p className="text-[10px] text-on-surface-variant">GPA: 3.98</p>
              </div>
              <span className="px-2 py-1 bg-secondary/10 text-secondary text-[10px] font-extrabold rounded">
                +2.4%
              </span>
            </div>
            <div className="flex items-center gap-3">
              <img
                alt="Student 2"
                className="w-10 h-10 rounded-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAe7HFUyHPLYbn5MuQQAJShdA4A4uHvrhyb7WZ3Q3NTVAgai31g0yVpKGc1CIbvpsqfMYzsGtjgh-hwQOajOPx1mpaJ9qu31ZngGfaGgsOgUJyYwGBW8KGAx2F7m2hdrxC2qogL69vc_qKgHUNptfltmt12GniYebeJOfAepfc9-2LoGEtvfXf7KfgLe1pfnnSG7HWJCETw9eeXE0qMsmSA1nzQtBgLpq8p3C86XMnQCq35tbDOgolwSB8D-41kQ9W8FYtmu4ok4iI"
              />
              <div className="flex-1">
                <p className="text-sm font-bold">Sofia Martinez</p>
                <p className="text-[10px] text-on-surface-variant">GPA: 3.92</p>
              </div>
              <span className="px-2 py-1 bg-secondary/10 text-secondary text-[10px] font-extrabold rounded">
                +1.8%
              </span>
            </div>
          </div>
          <button className="mt-6 text-center py-2 text-xs font-bold text-primary hover:bg-white rounded-lg transition-colors">
            View All Honor Students
          </button>
        </div>

        <div className="col-span-12 md:col-span-4 bg-tertiary/5 rounded-2xl p-6 border border-tertiary/10">
          <h4 className="text-xs font-bold text-tertiary uppercase tracking-widest mb-4">
            Risk of Drop-off
          </h4>
          <div className="bg-white rounded-xl p-4 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-tertiary/10 text-tertiary flex items-center justify-center">
                <span className="material-symbols-outlined">person_alert</span>
              </div>
              <div>
                <p className="text-3xl font-extrabold font-headline text-tertiary leading-none">
                  04
                </p>
                <p className="text-[10px] text-on-surface-variant font-bold uppercase mt-1">
                  Students At Risk
                </p>
              </div>
            </div>
            <button className="w-8 h-8 rounded-full border border-tertiary/20 flex items-center justify-center text-tertiary hover:bg-tertiary hover:text-white transition-colors">
              <span className="material-symbols-outlined text-sm">mail</span>
            </button>
          </div>
          <p className="mt-4 text-xs text-on-surface-variant leading-relaxed">
            Most risks are attributed to low attendance (avg. 62%) in the past 14
            days.
          </p>
        </div>

        <div className="col-span-12 md:col-span-4 bg-surface-container-highest rounded-2xl p-6">
          <h4 className="text-xs font-bold text-on-surface uppercase tracking-widest mb-4">
            Engagement Index
          </h4>
          <div className="flex items-end gap-1 h-24 mb-4">
            <div className="flex-1 bg-primary/40 rounded-t-md h-[40%]"></div>
            <div className="flex-1 bg-primary/40 rounded-t-md h-[55%]"></div>
            <div className="flex-1 bg-primary/40 rounded-t-md h-[48%]"></div>
            <div className="flex-1 bg-primary/40 rounded-t-md h-[70%]"></div>
            <div className="flex-1 bg-primary/40 rounded-t-md h-[65%]"></div>
            <div className="flex-1 bg-primary rounded-t-md h-[88%]"></div>
            <div className="flex-1 bg-primary/40 rounded-t-md h-[72%]"></div>
          </div>
          <div className="flex justify-between items-center">
            <p className="text-sm font-bold">Active Participation</p>
            <p className="text-sm font-extrabold text-primary">High</p>
          </div>
        </div>
      </div>

      {/* Footer / Branding Anchor */}
      <footer className="p-8 border-t border-surface-container mt-12 bg-surface">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 opacity-50">
            <span className="material-symbols-outlined text-xl">verified</span>
            <span className="text-sm font-bold font-headline uppercase tracking-tighter">
              Smart Campus Data Integrity Engine
            </span>
          </div>
          <div className="flex gap-6 text-xs font-medium text-on-surface-variant">
            <a className="hover:text-primary" href="#">Academic Policy</a>
            <a className="hover:text-primary" href="#">Data Privacy</a>
            <a className="hover:text-primary" href="#">Admin Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
