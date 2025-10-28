export default function Screen({title, subtitle, children}){
  return (
    <section className="max-w-md mx-auto min-h-screen flex flex-col gap-3 px-4 py-6">
      <header className="flex items-center justify-center gap-2 pt-2 pb-1">
        <div className="w-3 h-3 rounded-full bg-gradient-to-br from-blue-200 to-blue-500 drop-shadow-lg" />
        <div className="font-extrabold tracking-tight text-blue-100">Karyopath</div>
      </header>
      <div className="kp-card">
        {title && <h1 className="text-xl font-bold mb-1">{title}</h1>}
        {subtitle && <p className="text-slate-300 mb-2">{subtitle}</p>}
        {children}
      </div>
      <footer className="text-center text-xs text-slate-400 py-3">MVP • Clarity → Structure → Consistent Progress</footer>
    </section>
  )
}
