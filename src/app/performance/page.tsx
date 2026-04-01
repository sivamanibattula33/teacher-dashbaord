export default function PerformancePage() {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
      {/* Page Title & Quick Stats */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-headline font-extrabold tracking-tight text-on-surface">
            Student Performance
          </h2>
          <p className="text-slate-500 mt-1 font-medium">
            Semester 02 • Advanced Mathematics Section A
          </p>
        </div>
        <div className="flex gap-4">
          <div className="bg-surface-container-lowest px-5 py-3 rounded-xl flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-secondary-container/30 flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined">trending_up</span>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">
                Avg. Grade
              </p>
              <p className="text-xl font-extrabold text-on-surface">B+ (84%)</p>
            </div>
          </div>
          <div className="bg-surface-container-lowest px-5 py-3 rounded-xl flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-error-container/30 flex items-center justify-center text-error">
              <span className="material-symbols-outlined">warning</span>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">
                At Risk
              </p>
              <p className="text-xl font-extrabold text-on-surface">
                04 <span className="text-xs font-medium text-slate-400">Students</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bento Filter Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-1">
          <label className="block text-[11px] font-bold text-slate-500 uppercase mb-2 ml-1">
            Subject
          </label>
          <select className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-primary/20 appearance-none">
            <option>Advanced Mathematics</option>
            <option>Quantum Physics</option>
            <option>Linear Algebra</option>
          </select>
        </div>
        <div className="md:col-span-1">
          <label className="block text-[11px] font-bold text-slate-500 uppercase mb-2 ml-1">
            Exam Type
          </label>
          <select className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-primary/20 appearance-none">
            <option>All Evaluations</option>
            <option>Mid Term</option>
            <option>Internal Assessment</option>
            <option>Assignments</option>
          </select>
        </div>
        <div className="md:col-span-1">
          <label className="block text-[11px] font-bold text-slate-500 uppercase mb-2 ml-1">
            Semester
          </label>
          <select className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-primary/20 appearance-none">
            <option>Fall 2023 - Sem 02</option>
            <option>Spring 2024 - Sem 03</option>
          </select>
        </div>
        <div className="md:col-span-1 flex items-end">
          <button className="w-full bg-on-surface text-surface-container-lowest font-bold py-3 rounded-xl text-sm flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined text-[20px]">filter_list</span>
            Apply Filters
          </button>
        </div>
      </div>

      {/* Performance Table Module */}
      <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0px_12px_32px_rgba(25,28,30,0.04)]">
        <div className="px-6 py-5 flex items-center justify-between bg-surface-container-low/50">
          <h3 className="font-headline font-bold text-lg text-on-surface">
            Student Performance Grid
          </h3>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-primary flex items-center gap-1 shadow-sm border border-slate-100 active:scale-95 transition-transform">
              <span className="material-symbols-outlined text-[16px]">
                file_download
              </span>{" "}
              Export
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low/30">
                <th className="px-6 py-4 text-[11px] font-extrabold text-slate-500 uppercase tracking-widest border-none">
                  Student Name
                </th>
                <th className="px-6 py-4 text-[11px] font-extrabold text-slate-500 uppercase tracking-widest border-none">
                  Roll Number
                </th>
                <th className="px-6 py-4 text-[11px] font-extrabold text-slate-500 uppercase tracking-widest border-none">
                  Mid Term (40)
                </th>
                <th className="px-6 py-4 text-[11px] font-extrabold text-slate-500 uppercase tracking-widest border-none">
                  Internal (30)
                </th>
                <th className="px-6 py-4 text-[11px] font-extrabold text-slate-500 uppercase tracking-widest border-none">
                  Assignment (30)
                </th>
                <th className="px-6 py-4 text-[11px] font-extrabold text-slate-500 uppercase tracking-widest border-none">
                  Total (%)
                </th>
                <th className="px-6 py-4 text-[11px] font-extrabold text-slate-500 uppercase tracking-widest border-none text-right">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {/* Top Performer */}
              <tr className="hover:bg-slate-50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant flex items-center justify-center font-bold text-xs ring-2 ring-white">
                      ED
                    </div>
                    <p className="font-bold text-sm text-on-surface">
                      Ethan Davidson
                    </p>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-500">
                  MAT-2023-042
                </td>
                <td className="px-6 py-4 text-sm font-semibold">38</td>
                <td className="px-6 py-4 text-sm font-semibold">28</td>
                <td className="px-6 py-4 text-sm font-semibold">29</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm text-secondary">
                      95%
                    </span>
                    <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="w-[95%] h-full bg-secondary rounded-full"></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-[10px] font-extrabold uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>{" "}
                    Excellence
                  </span>
                </td>
              </tr>
              {/* Average Performer */}
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary-fixed text-on-primary-fixed-variant flex items-center justify-center font-bold text-xs ring-2 ring-white">
                      MS
                    </div>
                    <p className="font-bold text-sm text-on-surface">Maya Sharma</p>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-500">
                  MAT-2023-018
                </td>
                <td className="px-6 py-4 text-sm font-semibold">32</td>
                <td className="px-6 py-4 text-sm font-semibold">24</td>
                <td className="px-6 py-4 text-sm font-semibold">25</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm text-primary">
                      81%
                    </span>
                    <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="w-[81%] h-full bg-primary rounded-full"></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-extrabold uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>{" "}
                    On Track
                  </span>
                </td>
              </tr>
              {/* Weak Performer */}
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-error-container text-on-error-container flex items-center justify-center font-bold text-xs ring-2 ring-white">
                      LW
                    </div>
                    <p className="font-bold text-sm text-on-surface">Liam Walsh</p>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-500">
                  MAT-2023-089
                </td>
                <td className="px-6 py-4 text-sm font-semibold">18</td>
                <td className="px-6 py-4 text-sm font-semibold">15</td>
                <td className="px-6 py-4 text-sm font-semibold">20</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm text-error">53%</span>
                    <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="w-[53%] h-full bg-error rounded-full"></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-error/10 text-error text-[10px] font-extrabold uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-error"></span>{" "}
                    Needs Support
                  </span>
                </td>
              </tr>
              {/* Another Student */}
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center font-bold text-xs ring-2 ring-white">
                      SK
                    </div>
                    <p className="font-bold text-sm text-on-surface">Sophia King</p>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-500">
                  MAT-2023-005
                </td>
                <td className="px-6 py-4 text-sm font-semibold">29</td>
                <td className="px-6 py-4 text-sm font-semibold">22</td>
                <td className="px-6 py-4 text-sm font-semibold">27</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm text-on-surface-variant">
                      78%
                    </span>
                    <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="w-[78%] h-full bg-slate-500 rounded-full"></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-[10px] font-extrabold uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>{" "}
                    Stable
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 bg-surface-container-low/30 flex items-center justify-between border-t border-slate-50">
          <p className="text-[11px] text-slate-500 font-medium">
            Showing 4 of 48 students enrolled in Section A
          </p>
          <div className="flex gap-1">
            <button className="p-1.5 rounded-md hover:bg-white transition-all text-slate-400 disabled:opacity-30">
              <span className="material-symbols-outlined text-sm">chevron_left</span>
            </button>
            <button className="w-7 h-7 rounded-md bg-white text-primary text-[11px] font-bold shadow-sm ring-1 ring-slate-100">
              1
            </button>
            <button className="w-7 h-7 rounded-md hover:bg-white text-slate-500 text-[11px] font-bold transition-all">
              2
            </button>
            <button className="w-7 h-7 rounded-md hover:bg-white text-slate-500 text-[11px] font-bold transition-all">
              3
            </button>
            <button className="p-1.5 rounded-md hover:bg-white transition-all text-slate-400">
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Asymmetric Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-gradient-to-br from-white to-slate-50 p-8 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.02)] relative overflow-hidden">
          <div className="relative z-10">
            <h4 className="font-headline font-extrabold text-xl mb-4">
              Class Distribution Insight
            </h4>
            <div className="flex items-center gap-12 mb-6">
              <div>
                <p className="text-4xl font-extrabold text-on-surface">62%</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">
                  Scored &gt; 80%
                </p>
              </div>
              <div className="h-12 w-[1px] bg-slate-200"></div>
              <div className="flex-1">
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Overall performance has improved by{" "}
                  <span className="font-bold text-secondary">8.4%</span> compared
                  to the last assessment. Recommendation: Conduct an extra remedial
                  session for &quot;Liam Walsh&quot; and 3 others on Linear
                  Equations.
                </p>
              </div>
            </div>
            <button className="text-primary font-bold text-sm flex items-center gap-2 group">
              Generate detailed report
              <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </button>
          </div>
          {/* Decorative element */}
          <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-secondary-container/10 rounded-full blur-3xl"></div>
        </div>
        <div className="bg-primary p-8 rounded-2xl text-white relative overflow-hidden group">
          <h4 className="font-headline font-bold text-lg mb-2">
            Performance Alerts
          </h4>
          <p className="text-primary-fixed/80 text-sm mb-6 leading-relaxed">
            System identified a downward trend for 3 students in Practical
            Assignments.
          </p>
          <div className="space-y-3 mb-6">
            <div className="flex items-center justify-between p-3 bg-white/10 rounded-xl">
              <span className="text-xs font-medium">Liam Walsh</span>
              <span className="text-[10px] font-bold bg-white/20 px-2 py-0.5 rounded uppercase">
                Declining
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-white/10 rounded-xl">
              <span className="text-xs font-medium">Sarah Jenkins</span>
              <span className="text-[10px] font-bold bg-white/20 px-2 py-0.5 rounded uppercase">
                Declining
              </span>
            </div>
          </div>
          <button className="w-full bg-white text-primary font-extrabold py-3 rounded-xl text-xs uppercase tracking-widest hover:bg-slate-50 transition-colors">
            Notify Counselors
          </button>
        </div>
      </div>
    </div>
  );
}
