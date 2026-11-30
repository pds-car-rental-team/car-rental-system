import { CarFrontIcon } from 'lucide-react'
import { NavLink, Outlet } from 'react-router'

import { cn } from '@/lib/utils'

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
              <CarFrontIcon className="size-[1.125rem]" />
            </span>
            <span className="font-heading text-[1.0625rem] font-bold tracking-[-0.01em]">Locadora</span>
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
