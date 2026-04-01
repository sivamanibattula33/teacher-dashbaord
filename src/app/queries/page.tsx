export default function QueriesPage() {
  return (
    <div className="p-8 max-w-7xl mx-auto w-full">
      {/* Dashboard Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-on-surface mb-2 font-headline">
            Student Query System
          </h1>
          <p className="text-on-surface-variant font-medium">
            Manage academic questions and feedback from your current sessions.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-surface-container-low p-1 rounded-xl">
          <button className="px-4 py-2 bg-surface-container-lowest shadow-sm rounded-lg text-sm font-semibold text-primary transition-all">
            All Queries
          </button>
          <button className="px-4 py-2 text-sm font-medium text-slate-500 hover:text-slate-700 transition-all">
            My Inbox
          </button>
          <button className="px-4 py-2 text-sm font-medium text-slate-500 hover:text-slate-700 transition-all">
            Archived
          </button>
        </div>
      </div>

      {/* Bento Layout Container */}
      <div className="grid grid-cols-12 gap-6">
        {/* Filters & Stats (Left Column) */}
        <div className="col-span-12 lg:col-span-3 space-y-6">
          <div className="bg-surface-container-low rounded-2xl p-6">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">
              Live Statistics
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-surface-container-lowest rounded-xl">
                <span className="text-sm font-medium text-on-surface-variant">
                  Active Now
                </span>
                <span className="bg-secondary-container text-on-secondary-container text-xs font-bold px-2 py-0.5 rounded-full">
                  12
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-surface-container-lowest rounded-xl">
                <span className="text-sm font-medium text-on-surface-variant">
                  Pending
                </span>
                <span className="bg-error-container text-on-error-container text-xs font-bold px-2 py-0.5 rounded-full">
                  05
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-surface-container-lowest rounded-xl">
                <span className="text-sm font-medium text-on-surface-variant">
                  Resolved Today
                </span>
                <span className="bg-primary-fixed text-on-primary-fixed-variant text-xs font-bold px-2 py-0.5 rounded-full">
                  28
                </span>
              </div>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">
                Privacy Controls
              </h3>
              <span className="material-symbols-outlined text-slate-400 text-lg">
                verified_user
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-on-surface">
                Anonymous Mode
              </span>
              <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary transition-colors">
                <span className="inline-block h-4 w-4 translate-x-6 transform rounded-full bg-white transition-transform"></span>
              </button>
            </div>
            <p className="mt-3 text-xs text-on-surface-variant leading-relaxed">
              Allows students to post questions without revealing their identity to
              peers.
            </p>
          </div>
          {/* Subjects Filter */}
          <div className="bg-surface-container-low rounded-2xl p-6">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">
              Filter by Subject
            </h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-primary text-white text-xs font-bold rounded-full cursor-pointer">
                Advanced Physics
              </span>
              <span className="px-3 py-1 bg-surface-container-highest text-on-surface-variant text-xs font-bold rounded-full cursor-pointer hover:bg-surface-dim">
                Calculus III
              </span>
              <span className="px-3 py-1 bg-surface-container-highest text-on-surface-variant text-xs font-bold rounded-full cursor-pointer hover:bg-surface-dim">
                Quantum Mechanics
              </span>
              <span className="px-3 py-1 bg-surface-container-highest text-on-surface-variant text-xs font-bold rounded-full cursor-pointer hover:bg-surface-dim">
                Thermodynamics
              </span>
            </div>
          </div>
        </div>

        {/* Query List (Right Column) */}
        <div className="col-span-12 lg:col-span-9 space-y-6">
          {/* Query Card 1 (In Progress) */}
          <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-[0px_4px_12px_rgba(0,0,0,0.03)] transition-all hover:shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border-l-4 border-primary">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden">
                      <img
                        alt="Student Profile"
                        className="w-full h-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmrngIZ6XM3w155HYEiCfSWK1-ucwxqPzEuKo46c5zZ9Cy6GM6UUdL2ecH-QK3uEyismJxUghs02ya0OvxClU0qqdw3MiCd6d9O1X7ZkL3Z437C1B_lJJuYXHJQcA1bqo3GKtBl7Iuwl0u5r_QuHkgxL2rkuvBR7qmDofX5fTpH5aDAcwxrgDT8cejw46PpMOhTw8DUio2I_fMlAcD26w0xgxSqLUtE-P2DzBXabHH40dYDxJCTbdMpY7G6CjpOE1VGCDGENJwi_s"
                      />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-on-surface font-headline">
                        Leo Maxwell
                      </h4>
                      <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">
                        Advanced Physics • 12 mins ago
                      </p>
                    </div>
                  </div>
                  <span className="bg-primary-fixed text-on-primary-fixed-variant text-[10px] font-extrabold uppercase px-3 py-1 rounded-full">
                    In Progress
                  </span>
                </div>
                <h3 className="text-lg font-bold text-on-surface mb-2">
                  Clarification on Bohr&apos;s Model energy levels?
                </h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
                  I&apos;m struggling to understand the transition between n=2 and
                  n=3. Does the energy absorbed specifically match the photon
                  frequency exactly or can it be higher?
                </p>
                <div className="flex items-center gap-4 border-t border-slate-50 pt-4">
                  <div className="flex-1 relative">
                    <input
                      className="w-full bg-surface-container-low border-none rounded-xl px-4 py-2 text-sm focus:ring-1 focus:ring-primary outline-none"
                      placeholder="Write a quick reply..."
                      type="text"
                    />
                  </div>
                  <button className="bg-primary-container text-white px-5 py-2 rounded-xl text-sm font-bold active:scale-95 transition-all">
                    Send
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Query Card 2 (Anonymous & Open) */}
          <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-[0px_4px_12px_rgba(0,0,0,0.03)] transition-all hover:shadow-[0px_12px_32px_rgba(25,28,30,0.04)]">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary-fixed-dim flex items-center justify-center">
                      <span
                        className="material-symbols-outlined text-on-secondary-fixed-variant"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        visibility_off
                      </span>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-on-surface font-headline italic">
                        Anonymous Student
                      </h4>
                      <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">
                        Calculus III • 45 mins ago
                      </p>
                    </div>
                  </div>
                  <span className="bg-error-container text-on-error-container text-[10px] font-extrabold uppercase px-3 py-1 rounded-full">
                    Open
                  </span>
                </div>
                <h3 className="text-lg font-bold text-on-surface mb-2">
                  Double Integrals in Polar Coordinates
                </h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
                  Can we go over the change of variables one more time in the next
                  lecture? The Jacobi determinant part is still confusing when we
                  switch from Cartesian.
                </p>
                <div className="flex items-center gap-3">
                  <button className="text-primary text-sm font-bold hover:bg-primary/5 px-4 py-2 rounded-lg transition-all flex items-center gap-2">
                    <span className="material-symbols-outlined text-lg">
                      reply
                    </span>{" "}
                    Quick Reply
                  </button>
                  <button className="text-slate-500 text-sm font-bold hover:bg-slate-50 px-4 py-2 rounded-lg transition-all flex items-center gap-2">
                    <span className="material-symbols-outlined text-lg">
                      assignment_ind
                    </span>{" "}
                    Assign to TA
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Query Card 3 (Resolved) */}
          <div className="bg-surface-container-lowest/60 rounded-2xl p-6 shadow-sm border border-slate-100 opacity-80">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden grayscale">
                      <img
                        alt="Student Profile"
                        className="w-full h-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuByIQYs8WGfoPubtsPPyreMPKbuiHKZozVx2lkEkBZDNelBI2ialvfVEHr26X_HjmFcVogk8_YMXE2IMQv1ZY8Wf_LTDcQJybNwt6vUXCNPJqA_JJzaonQQQHifMmcI6GHbzhX8BnDCULbanFuxwea3QcHiQYa17TMC9m1GtCgY1MMjRAqgR2P82skjx8dFjSJB1HPQCpNtmRu27n4s94tpqawxT4qBHKIHQSwlV5llsCyC0SCbYvLppfd0RQl9r5XycliXga_JxIA"
                      />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-500 font-headline">
                        Sophia Chen
                      </h4>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                        Advanced Physics • 2 hours ago
                      </p>
                    </div>
                  </div>
                  <span className="bg-surface-container-high text-slate-500 text-[10px] font-extrabold uppercase px-3 py-1 rounded-full flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">
                      check_circle
                    </span>{" "}
                    Resolved
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-400 mb-2">
                  Lab Report Deadline Extension?
                </h3>
                <div className="bg-surface-container rounded-xl p-4 mb-2">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold text-primary uppercase">
                      You Replied:
                    </span>
                    <span className="text-[10px] text-slate-400">1 hour ago</span>
                  </div>
                  <p className="text-sm text-slate-600 italic">
                    &quot;Yes Sophia, the deadline has been moved to Friday 5 PM for
                    everyone due to the lab maintenance.&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Empty State / Load More */}
          <div className="py-8 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-slate-300 text-3xl">
                hourglass_empty
              </span>
            </div>
            <h4 className="text-slate-500 font-bold">No more pending queries</h4>
            <p className="text-slate-400 text-sm">
              You&apos;re all caught up for today&apos;s sessions.
            </p>
            <button className="mt-4 text-primary text-sm font-bold hover:underline">
              View History
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
