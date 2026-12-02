import { NavLink, Outlet } from 'react-router'

import { cn } from '@/lib/utils'

function IconeKarter({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <mask id="karter-pista">
          <rect width="64" height="64" fill="white" />
          <line x1="38.4" y1="33.9" x2="41.1" y2="37.8" stroke="black" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="42.7" y1="40.1" x2="45.1" y2="43.6" stroke="black" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="46.9" cy="46.2" r="1.4" fill="black" />
        </mask>
      </defs>
      <line x1="13.5" y1="24" x2="17.5" y2="24" stroke="currentColor" strokeWidth="3.8" strokeLinecap="round" opacity="0.55" />
      <line x1="9.5" y1="32" x2="17.5" y2="32" stroke="currentColor" strokeWidth="3.8" strokeLinecap="round" opacity="0.88" />
      <line x1="14" y1="40" x2="17.5" y2="40" stroke="currentColor" strokeWidth="3.8" strokeLinecap="round" opacity="0.55" />
      <line x1="27" y1="15.5" x2="27" y2="48.5" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
      <line x1="27" y1="35" x2="47.5" y2="16.5" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
      <line x1="35" y1="29" x2="48.5" y2="48.5" stroke="currentColor" strokeWidth="9.5" strokeLinecap="round" mask="url(#karter-pista)" />
    </svg>
  )
}

/** Cada novo módulo (veículos, locações...) entra no menu adicionando um item aqui. */
const MENU = [
  { rotulo: 'Painel', para: '/painel' },
  { rotulo: 'Clientes', para: '/clientes' },
  { rotulo: 'Veículos', para: '/veiculos' },
  { rotulo: 'Disponibilidade', para: '/disponibilidade' },
  { rotulo: 'Locações', para: '/locacoes' },
  { rotulo: 'Financeiro', para: '/financeiro' },
]

export function AppLayout() {
  return (
    <div className="flex h-svh flex-col">
      <div className="bg-header text-header-foreground">
        <div className="flex flex-wrap items-center gap-x-9 px-4 sm:px-10">
          <div className="flex min-h-16 items-center gap-2.5">
            <span className="flex size-[2.125rem] items-center justify-center rounded-[0.625rem] bg-primary text-primary-foreground">
              <IconeKarter className="size-full" />
            </span>
            <span className="font-heading text-[1.0625rem] font-bold tracking-[-0.01em]">Karter</span>
          </div>

          <nav aria-label="Menu principal" className="flex flex-wrap gap-1">
            {MENU.map(({ rotulo, para }) => (
              <NavLink
                key={para}
                to={para}
                className={({ isActive }) =>
                  cn(
                    'flex min-h-16 items-center border-y-[3px] border-transparent px-3.5 font-medium text-header-muted transition-colors hover:text-header-foreground',
                    isActive && 'border-b-header-accent font-semibold text-header-foreground',
                  )
                }
              >
                {rotulo}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      {/* A página nunca rola: quem rola é a área da tabela (DataTable). */}
      <main className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-10 sm:py-8">
        <div className="mx-auto flex h-full max-w-[70rem] flex-col gap-6">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
