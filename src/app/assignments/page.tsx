export default function AssignmentsPage() {
  return (
    <div className="p-8 max-w-7xl mx-auto w-full">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <nav className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
            <span>Dashboard</span>
            <span className="material-symbols-outlined text-[10px]">
              chevron_right
            </span>
            <span className="text-primary">Assignments</span>
          </nav>
          <h2 className="text-4xl font-extrabold text-on-surface font-headline tracking-tight">
            Assignments &amp; Tests
          </h2>
          <p className="text-on-surface-variant mt-2 max-w-lg">
            Manage your academic workload, track student progress across classes,
            and distribute feedback efficiently.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-surface-container-highest text-primary font-bold rounded-xl hover:bg-primary/5 transition-all text-sm">
            <span className="material-symbols-outlined">upload_file</span>
            Upload CSV
          </button>
          <button className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-br from-primary to-primary-container text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all text-sm">
            <span className="material-symbols-outlined">add_task</span>
            Create New Assignment
          </button>
        </div>
      </div>

      {/* Bento Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)]">
          <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 mb-4">
            <span className="material-symbols-outlined">pending_actions</span>
          </div>
          <p className="text-sm font-medium text-slate-500 mb-1">
            Active Assignments
          </p>
          <h4 className="text-2xl font-bold text-on-surface">12</h4>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)]">
          <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center text-teal-600 mb-4">
            <span className="material-symbols-outlined">check_circle</span>
          </div>
          <p className="text-sm font-medium text-slate-500 mb-1">
            Completed This Week
          </p>
          <h4 className="text-2xl font-bold text-on-surface">08</h4>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)]">
          <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600 mb-4">
            <span className="material-symbols-outlined">feedback</span>
          </div>
          <p className="text-sm font-medium text-slate-500 mb-1">
            Feedback Pending
          </p>
          <h4 className="text-2xl font-bold text-on-surface">45</h4>
        </div>
        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border-l-4 border-secondary">
          <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary mb-4">
            <span className="material-symbols-outlined">trending_up</span>
          </div>
          <p className="text-sm font-medium text-slate-500 mb-1">
            Avg. Submission Rate
          </p>
          <h4 className="text-2xl font-bold text-on-surface">92%</h4>
        </div>
      </div>

      {/* List Section */}
      <div className="bg-surface-container-low rounded-3xl p-1 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5">
          <div className="flex items-center gap-6">
            <button className="text-sm font-bold text-primary relative pb-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary">
              Active (7)
            </button>
            <button className="text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors">
              Completed
            </button>
            <button className="text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors">
              Drafts
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg bg-white text-slate-400 shadow-sm border border-slate-100">
              <span className="material-symbols-outlined text-sm">
                filter_list
              </span>
            </button>
            <button className="p-2 rounded-lg bg-white text-slate-400 shadow-sm border border-slate-100">
              <span className="material-symbols-outlined text-sm">sort</span>
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-1 p-2">
          {/* Assignment Item 1 */}
          <div className="group bg-surface-container-lowest hover:bg-white rounded-2xl p-4 flex items-center gap-6 transition-all shadow-sm">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-slate-50 flex flex-col items-center justify-center border border-slate-100">
              <span className="text-[10px] font-bold text-slate-400 uppercase">
                Oct
              </span>
              <span className="text-lg font-extrabold text-slate-900 leading-none">
                24
              </span>
            </div>
            <div className="flex-grow">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-700 uppercase tracking-tight">
                  Grade 10-A
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 uppercase tracking-tight">
                  Physics
                </span>
              </div>
              <h3 className="font-bold text-on-surface text-base group-hover:text-primary transition-colors">
                Quantum Mechanics Fundamentals - Lab Report
              </h3>
              <div className="flex items-center gap-4 mt-1">
                <div className="flex items-center gap-1.5 text-xs text-on-surface-variant font-medium">
                  <span className="material-symbols-outlined text-base">
                    timer
                  </span>
                  Due in 2 days
                </div>
                <div className="flex items-center gap-1.5 text-xs text-on-surface-variant font-medium">
                  <span className="material-symbols-outlined text-base">
                    description
                  </span>
                  PDF, DOCX
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2 w-48">
              <div className="w-full flex justify-between items-center mb-1">
                <span className="text-xs font-bold text-on-surface">
                  35/50 Submitted
                </span>
                <span className="text-xs font-medium text-slate-400">70%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full"
                  style={{ width: "70%" }}
                ></div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
                <span className="material-symbols-outlined">edit</span>
              </button>
              <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
                <span className="material-symbols-outlined">more_vert</span>
              </button>
            </div>
          </div>
          {/* Assignment Item 2 */}
          <div className="group bg-surface-container-lowest hover:bg-white rounded-2xl p-4 flex items-center gap-6 transition-all shadow-sm">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-slate-50 flex flex-col items-center justify-center border border-slate-100">
              <span className="text-[10px] font-bold text-slate-400 uppercase">
                Oct
              </span>
              <span className="text-lg font-extrabold text-slate-900 leading-none">
                26
              </span>
            </div>
            <div className="flex-grow">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-700 uppercase tracking-tight">
                  Grade 12-C
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 uppercase tracking-tight">
                  Mathematics
                </span>
              </div>
              <h3 className="font-bold text-on-surface text-base group-hover:text-primary transition-colors">
                Differential Equations Mid-term Test
              </h3>
              <div className="flex items-center gap-4 mt-1">
                <div className="flex items-center gap-1.5 text-xs text-on-surface-variant font-medium">
                  <span className="material-symbols-outlined text-base">
                    timer
                  </span>
                  Due in 4 days
                </div>
                <div className="flex items-center gap-1.5 text-xs text-on-surface-variant font-medium">
                  <span className="material-symbols-outlined text-base">
                    computer
                  </span>
                  Online Quiz
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2 w-48">
              <div className="w-full flex justify-between items-center mb-1">
                <span className="text-xs font-bold text-on-surface">
                  12/50 Submitted
                </span>
                <span className="text-xs font-medium text-slate-400">24%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full"
                  style={{ width: "24%" }}
                ></div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
                <span className="material-symbols-outlined">edit</span>
              </button>
              <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
                <span className="material-symbols-outlined">more_vert</span>
              </button>
            </div>
          </div>
          {/* Assignment Item 3 */}
          <div className="group bg-surface-container-lowest hover:bg-white rounded-2xl p-4 flex items-center gap-6 transition-all shadow-sm">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-slate-50 flex flex-col items-center justify-center border border-slate-100">
              <span className="text-[10px] font-bold text-slate-400 uppercase">
                Oct
              </span>
              <span className="text-lg font-extrabold text-slate-900 leading-none">
                28
              </span>
            </div>
            <div className="flex-grow">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-700 uppercase tracking-tight">
                  Grade 11-B
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 uppercase tracking-tight">
                  Chemistry
                </span>
              </div>
              <h3 className="font-bold text-on-surface text-base group-hover:text-primary transition-colors">
                Organic Compounds Synthesis Workshop
              </h3>
              <div className="flex items-center gap-4 mt-1">
                <div className="flex items-center gap-1.5 text-xs text-on-surface-variant font-medium">
                  <span className="material-symbols-outlined text-base">
                    timer
                  </span>
                  Due in 6 days
                </div>
                <div className="flex items-center gap-1.5 text-xs text-on-surface-variant font-medium text-secondary font-bold">
                  <span className="material-symbols-outlined text-base">
                    group
                  </span>
                  Group Project
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2 w-48">
              <div className="w-full flex justify-between items-center mb-1">
                <span className="text-xs font-bold text-on-surface">
                  48/50 Submitted
                </span>
                <span className="text-xs font-medium text-slate-400">96%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-secondary rounded-full"
                  style={{ width: "96%" }}
                ></div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
                <span className="material-symbols-outlined">edit</span>
              </button>
              <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
                <span className="material-symbols-outlined">more_vert</span>
              </button>
            </div>
          </div>
        </div>
        <div className="px-6 py-4 flex justify-center">
          <button className="text-xs font-bold text-slate-500 hover:text-primary transition-colors uppercase tracking-widest flex items-center gap-2">
            View All Active Assignments
            <span className="material-symbols-outlined text-sm">
              keyboard_arrow_down
            </span>
          </button>
        </div>
      </div>

      {/* Contextual Insight Area */}
      <div className="mt-12 flex flex-col md:flex-row gap-8">
        <div className="flex-1 bg-surface-container p-8 rounded-3xl relative overflow-hidden group">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/50 text-secondary text-xs font-bold mb-4">
              <span className="material-symbols-outlined text-sm">
                auto_awesome
              </span>
              Smart Insights
            </div>
            <h4 className="text-2xl font-bold text-on-surface mb-3 leading-tight">
              Improve Grading Speed with AI
            </h4>
            <p className="text-on-surface-variant mb-6 text-sm leading-relaxed max-w-sm">
              Automate the grading of objective questions and receive structural
              feedback suggestions for essay-based assignments.
            </p>
            <button className="px-5 py-2 bg-on-surface text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-all">
              Explore Feature
            </button>
          </div>
          {/* Decorative element */}
          <div className="absolute right-0 top-0 w-48 h-48 bg-secondary/5 rounded-full -mr-12 -mt-12 group-hover:scale-110 transition-transform duration-700"></div>
        </div>
        <div className="w-full md:w-80 bg-white p-6 rounded-3xl shadow-sm">
          <h5 className="font-bold text-on-surface mb-4">Quick Mark Upload</h5>
          <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-primary/40 hover:bg-primary/5 transition-all cursor-pointer">
            <span className="material-symbols-outlined text-primary text-3xl mb-2">
              upload_file
            </span>
            <p className="text-xs font-bold text-slate-900 mb-1">Drag CSV here</p>
            <p className="text-[10px] text-slate-400">
              Supported: .csv, .xlsx (max 10MB)
            </p>
          </div>
          <div className="mt-6 flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-tighter">
            <span>Recent Uploads</span>
            <a className="text-primary" href="#">
              Manage
            </a>
          </div>
          <div className="mt-3 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400">
                <span className="material-symbols-outlined text-lg">grid_on</span>
              </div>
              <div className="flex-grow">
                <p className="text-xs font-bold text-on-surface truncate">
                  marks_grade_10_final.csv
                </p>
                <p className="text-[10px] text-teal-600">Successfully synced</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
