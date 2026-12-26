import { NAV_ITEMS } from '../data/portfolio'
import { Magnetic } from '../cursor/Magnetic'

interface NavbarProps {
  onNavigate: (id: string) => void
  magneticEnabled: boolean
}

export function Navbar({ onNavigate, magneticEnabled }: NavbarProps) {
  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-[#2A2F34]/60 bg-[#0E1012]/75 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <Magnetic enabled={magneticEnabled} strength={5}>
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('hero')
            }}
            className="font-mono text-xs tracking-[0.2em] uppercase text-[#F2F4F5] hover:text-[#3DF58A] transition-colors flex items-center gap-2.5"
          >
            <span className="w-2 h-2 rounded-full bg-[#3DF58A]" aria-hidden="true" />
            CGMD
          </a>
        </Magnetic>

        <nav aria-label="Primary navigation" className="flex items-center gap-5 md:gap-8 overflow-x-auto overflow-y-hidden md:overflow-visible">
          {NAV_ITEMS.map((item) => (
            <Magnetic key={item.id} enabled={magneticEnabled} strength={6}>
              <a
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate(item.id)
                }}
                className="font-mono text-xs tracking-wider uppercase text-[#929AA3] hover:text-[#F2F4F5] focus-visible:text-[#3DF58A] transition-colors whitespace-nowrap py-1"
              >
                {item.label}
              </a>
            </Magnetic>
          ))}
        </nav>
      </div>
    </header>
  )
}
