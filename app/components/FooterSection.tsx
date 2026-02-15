import Link from 'next/link';

export default function Footer() {
  const sections = [
    {
      title: 'Solutions',
      links: [
        { name: 'Industrial Modules', href: '#' },
        { name: 'Power Systems', href: '#' },
        { name: 'Semiconductors', href: '#' },
        { name: 'Sensor Arrays', href: '#' },
      ],
    },
    {
      title: 'Supply Chain',
      links: [
        { name: 'Global Sourcing', href: '#' },
        { name: 'Wholesale Operations', href: '#' },
        { name: 'Quality Control', href: '#' },
        { name: 'Order Logistics', href: '#' },
      ],
    },
    {
      title: 'Support',
      links: [
        { name: 'Technical Docs', href: '#' },
        { name: 'API Reference', href: '#' },
        { name: 'Compliance', href: '#' },
        { name: 'Contact Engineering', href: '#' },
      ],
    },
  ];

  return (
    <footer className="bg-white text-[#111] pt-20 pb-10 border-t border-[#e5e5e5] font-sans">
      <div className="max-w-[1280px] mx-auto px-8 lg:px-16">
        
        {/* Top Section: Brand & Navigation */}
        <div className="flex flex-col lg:flex-row justify-between gap-16 mb-24">
          
          {/* Brand Column */}
          <div className="max-w-sm">
            <h2 className="text-lg font-bold tracking-tight mb-4">GIZMANDU</h2>
            <p className="text-[13px] leading-relaxed text-[#6e6e73] font-normal">
              Precision hardware infrastructure for Nepal’s technology sector. 
              Delivering engineering-standard components and integrated supply chain solutions.
            </p>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-12 lg:gap-x-24 gap-y-10">
            {sections.map((section) => (
              <div key={section.title}>
                <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#1d1d1f] mb-5">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link 
                        href={link.href} 
                        className="text-[13px] text-[#424245] hover:text-black transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section: Legal & Regional */}
        <div className="pt-8 border-t border-[#f2f2f2]">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
              <span className="text-[12px] text-[#86868b]">
                © 2026 Gizmandu Innovations Ltd.
              </span>
              <div className="flex gap-4">
                {['Privacy Policy', 'Terms of Service', 'Cookie Settings'].map((item) => (
                  <Link 
                    key={item} 
                    href="#" 
                    className="text-[12px] text-[#424245] hover:underline underline-offset-2"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              <span className="text-[12px] font-medium text-[#1d1d1f]">Kathmandu, NP</span>
            </div>
          </div>
          
          <div className="mt-8">
            <p className="text-[11px] text-[#a1a1a6] leading-relaxed max-w-2xl">
              Gizmandu is a registered trademark of Gizmandu Innovations. Engineering specifications and availability are subject to change without notice. All sourced components undergo rigorous quality verification.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}