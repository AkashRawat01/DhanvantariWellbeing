export default function Hero(){
  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br ... shadow-lg z-0">
      <div className="relative z-10 max-w-3xl">
        <h1 className="text-4xl font-bold leading-tight">Welcome to Dhanvantari Wellbeing</h1>
        <p className="mt-4 text-white/90">
          Connecting patients with trusted medical services: travel & logistics, legal & insurance,
          language support, medical representatives, and clinical services.
        </p>
        <div className="mt-6 flex gap-3">
          <a href="/services/medical-services" className="rounded-xl bg-white px-5 py-3 font-medium text-blue-700 hover:bg-blue-50">Explore Services</a>
          <a href="/about" className="rounded-xl border border-white/40 px-5 py-3 text-white hover:bg-white/10">Learn more</a>
        </div>
      </div>
      {/* subtle gradient blobs */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
    </section>
  )
}

