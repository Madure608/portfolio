const AppLayout = ({ children }) => (
  <div className="relative min-h-screen bg-[color:var(--bg)] text-[color:var(--ink)]">
    <div className="absolute inset-0 bg-grid" />
    <div className="relative z-10">{children}</div>
  </div>
)

export default AppLayout
