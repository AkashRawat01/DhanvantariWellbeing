import Link from 'next/link'

const items = [
  { title:'Travel & Logistics', href:'/services/travel-logistics', desc:'Visa, travel, stay, and hospital coordination' },
  { title:'Insurance & Legal', href:'/services/insurance-legal', desc:'Coverage help, claims, legal guidance' },
  { title:'Language Services', href:'/services/language-services', desc:'Translation, interpreters, cultural liaison' },
  { title:'Medical Representative', href:'/services/medical-representative', desc:'On-ground assistance and advocacy' },
  { title:'Medical Services', href:'/services/medical-services', desc:'Consults, diagnostics, procedures, second opinions' },
]

export default function ServicesGrid(){
  return (
    <section className="mt-10">
      <h2 className="mb-4 text-2xl font-semibold">What we offer</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(card => (
          <Link key={card.href} href={card.href}
            className="group rounded-2xl border bg-white p-5 shadow hover:shadow-lg">
            <h3 className="text-lg font-semibold group-hover:text-blue-700">{card.title}</h3>
            <p className="mt-2 text-sm text-gray-600">{card.desc}</p>
            <span className="mt-4 inline-block text-sm text-blue-700 group-hover:underline">Learn more →</span>
          </Link>
        ))}
      </div>
    </section>
  )
}

