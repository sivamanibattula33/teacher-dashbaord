export default function NotificationsPage() {
  return (
    <div className="p-8 max-w-6xl mx-auto w-full">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div>
          <nav className="flex items-center gap-2 text-xs font-bold text-slate-400 mb-2 uppercase tracking-widest">
            <span>Teacher Hub</span>
            <span className="material-symbols-outlined text-[10px]">
              chevron_right
            </span>
            <span className="text-primary">Notifications</span>
          </nav>
          <h1 className="text-4xl font-extrabold font-headline tracking-tight text-on-surface">
            System Alerts &amp; Updates
          </h1>
          <p className="mt-2 text-on-surface-variant text-lg">
            Manage your academic priorities and student alerts.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 rounded-xl bg-white shadow-sm hover:shadow-md transition-all text-sm font-bold text-slate-700 flex items-center gap-2 border border-slate-100">
            <span className="material-symbols-outlined text-lg">
              filter_list
            </span>
            Filter
          </button>
          <button className="px-5 py-2.5 rounded-xl bg-white shadow-sm hover:shadow-md transition-all text-sm font-bold text-slate-700 flex items-center gap-2 border border-slate-100">
            <span className="material-symbols-outlined text-lg">
              done_all
            </span>
            Mark All as Read
          </button>
        </div>
      </div>

      {/* Dashboard Overview Stats (Bento Style) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-3xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border border-slate-50 flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-error-container/30 flex items-center justify-center text-error">
            <span
              className="material-symbols-outlined text-3xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              warning
            </span>
          </div>
          <div>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wide">
              Critical
            </p>
            <p className="text-3xl font-extrabold text-on-surface">03</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border border-slate-50 flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-tertiary-fixed/30 flex items-center justify-center text-tertiary">
            <span className="material-symbols-outlined text-3xl">
              priority_high
            </span>
          </div>
          <div>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wide">
              Warnings
            </p>
            <p className="text-3xl font-extrabold text-on-surface">08</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border border-slate-50 flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-primary-fixed/30 flex items-center justify-center text-primary">
            <span
              className="material-symbols-outlined text-3xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              info
            </span>
          </div>
          <div>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wide">
              Info
            </p>
            <p className="text-3xl font-extrabold text-on-surface">12</p>
          </div>
        </div>
      </div>

      {/* Main Notification List */}
      <div className="space-y-4">
        {/* Category Label */}
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-4 pl-2">
          Today
        </h3>

        {/* Critical Alert */}
        <div className="group relative bg-white hover:bg-surface-container-low transition-all duration-300 rounded-[2rem] p-1 shadow-[0px_2px_8px_rgba(0,0,0,0.02)] overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-2 bg-error"></div>
          <div className="flex items-center gap-6 p-5">
            <div className="w-12 h-12 rounded-2xl bg-error/10 flex items-center justify-center text-error shrink-0">
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                report
              </span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-error/10 text-error text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-tighter">
                  Critical
                </span>
                <span className="text-xs font-medium text-slate-400">
                  10:45 AM
                </span>
              </div>
              <h4 className="text-lg font-bold text-on-surface leading-tight">
                Low Attendance Alert: CSE-B (Section 2)
              </h4>
              <p className="text-on-surface-variant text-sm mt-1">
                Attendance dropped below 65% for the last 3 consecutive sessions.
                Immediate review required.
              </p>
            </div>
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity pr-4">
              <button className="p-2 bg-surface-container rounded-xl hover:bg-primary-container hover:text-white transition-colors">
                <span className="material-symbols-outlined text-xl">check</span>
              </button>
              <button className="p-2 bg-surface-container rounded-xl hover:bg-surface-container-highest transition-colors">
                <span className="material-symbols-outlined text-xl">
                  more_vert
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Warning Alert */}
        <div className="group relative bg-white hover:bg-surface-container-low transition-all duration-300 rounded-[2rem] p-1 shadow-[0px_2px_8px_rgba(0,0,0,0.02)] overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-2 bg-tertiary"></div>
          <div className="flex items-center gap-6 p-5">
            <div className="w-12 h-12 rounded-2xl bg-tertiary/10 flex items-center justify-center text-tertiary shrink-0">
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                assignment_late
              </span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-tertiary/10 text-tertiary text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-tighter">
                  Warning
                </span>
                <span className="text-xs font-medium text-slate-400">
                  09:15 AM
                </span>
              </div>
              <h4 className="text-lg font-bold text-on-surface leading-tight">
                Upcoming Deadlines: Internal Assessment Papers
              </h4>
              <p className="text-on-surface-variant text-sm mt-1">
                Final grading for Batch 2023 must be uploaded by tomorrow
                midnight to avoid system lockout.
              </p>
            </div>
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity pr-4">
              <button className="p-2 bg-surface-container rounded-xl hover:bg-primary-container hover:text-white transition-colors">
                <span className="material-symbols-outlined text-xl">check</span>
              </button>
              <button className="p-2 bg-surface-container rounded-xl hover:bg-surface-container-highest transition-colors">
                <span className="material-symbols-outlined text-xl">
                  more_vert
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Info Alert */}
        <div className="group relative bg-white hover:bg-surface-container-low transition-all duration-300 rounded-[2rem] p-1 shadow-[0px_2px_8px_rgba(0,0,0,0.02)] overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-2 bg-primary"></div>
          <div className="flex items-center gap-6 p-5">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                calendar_month
              </span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-primary/10 text-primary text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-tighter">
                  Reminder
                </span>
                <span className="text-xs font-medium text-slate-400">
                  Yesterday, 4:30 PM
                </span>
              </div>
              <h4 className="text-lg font-bold text-on-surface leading-tight">
                Reminder: Bring Record Books for CSE-A tomorrow
              </h4>
              <p className="text-on-surface-variant text-sm mt-1">
                Laboratory session scheduled for 10:00 AM. Please ensure all 45
                students have their signed logs.
              </p>
            </div>
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity pr-4">
              <button className="p-2 bg-surface-container rounded-xl hover:bg-primary-container hover:text-white transition-colors">
                <span className="material-symbols-outlined text-xl">check</span>
              </button>
              <button className="p-2 bg-surface-container rounded-xl hover:bg-surface-container-highest transition-colors">
                <span className="material-symbols-outlined text-xl">
                  more_vert
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Category Label */}
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] pt-6 mb-4 pl-2">
          Last Week
        </h3>

        {/* Tonal Shift Content Card (Secondary Style) */}
        <div className="bg-surface-container-low rounded-[2.5rem] p-8 border border-white/50">
          <div className="flex items-start gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-secondary/10 text-secondary text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-widest">
                  Performance Insight
                </span>
              </div>
              <h2 className="text-2xl font-bold font-headline mb-3">
                Monthly Analytics Ready
              </h2>
              <p className="text-on-surface-variant leading-relaxed max-w-2xl">
                Your department&apos;s performance report for October has been
                generated. Students in CSE-B have shown a 12% improvement in
                practical coding scores compared to last month.
              </p>
              <div className="mt-6 flex gap-4">
                <button className="px-6 py-3 bg-secondary text-white rounded-2xl font-bold text-sm shadow-md hover:shadow-lg transition-all active:scale-95">
                  View Full Report
                </button>
                <button className="px-6 py-3 bg-white text-secondary rounded-2xl font-bold text-sm border border-secondary/20 hover:bg-secondary/5 transition-all">
                  Dismiss
                </button>
              </div>
            </div>
            <div className="hidden lg:block w-48 h-48 bg-white p-4 rounded-3xl shadow-sm rotate-3 border border-slate-100">
              <img
                alt="Analytics Graph"
                className="w-full h-full object-cover rounded-2xl"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYqWAF2jvAHpB6vXKYwHtasEkYj_PkgGRH1PwGKWs45f4X6GpjpBdADt5-8IUXTswS9xt_-w-6d-BhZSWZhw-qomDeUNlNvanirCOZ4PEJ7UOVGEC5ouZIksfm21LoLcPkvtC8Z2QgsLcIYG2oYDZz03TgMiA9Lmm4kHB_Xi7RHQd4Ub-GiqVHLk1OhmwhsmicagFYCOpie3QzfreJTwlZ6MYM_zMgP5eD4kUrCv8GHCxFkm-ntxhOGX6JxJiqHWhuUJ0xRfVUkus"
              />
            </div>
          </div>
        </div>

        {/* Regular Alert */}
        <div className="group relative bg-white hover:bg-surface-container-low transition-all duration-300 rounded-[2rem] p-1 shadow-[0px_2px_8px_rgba(0,0,0,0.02)] overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-2 bg-slate-200"></div>
          <div className="flex items-center gap-6 p-5 opacity-70">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 shrink-0">
              <span className="material-symbols-outlined">meeting_room</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-slate-100 text-slate-500 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-tighter">
                  General
                </span>
                <span className="text-xs font-medium text-slate-400">
                  Oct 24, 2023
                </span>
              </div>
              <h4 className="text-lg font-bold text-slate-500 leading-tight">
                Faculty Meeting Postponed
              </h4>
              <p className="text-slate-400 text-sm mt-1">
                The monthly coordination meeting has been rescheduled to Friday, Oct
                27 at 4:00 PM.
              </p>
            </div>
            <div className="flex items-center gap-2 pr-4">
              <span
                className="material-symbols-outlined text-slate-300"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                done
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Empty State / Footer Callout */}
      <div className="mt-16 flex flex-col items-center text-center py-12 px-6 rounded-[3rem] bg-gradient-to-b from-surface-container-low to-surface">
        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl mb-6">
          <span className="material-symbols-outlined text-4xl text-primary/30">
            auto_awesome
          </span>
        </div>
        <h3 className="text-xl font-bold mb-2">You&apos;re all caught up!</h3>
        <p className="text-on-surface-variant max-w-sm mb-8">
          All critical actions have been addressed. We&apos;ll notify you if
          anything else needs your attention.
        </p>
        <button className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all">
          View Notification History
          <span className="material-symbols-outlined text-lg">arrow_forward</span>
        </button>
      </div>

      {/* Footer */}
      <footer className="mt-auto p-8 text-center text-slate-400 text-sm border-t border-slate-100">
        <p>© 2023 Smart Campus Systems. Academic Teacher Portal v4.2.0</p>
      </footer>
    </div>
  );
}
