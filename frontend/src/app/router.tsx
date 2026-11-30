import { createBrowserRouter, Navigate } from 'react-router'

import { ClientesPage } from '@/features/clientes/pages/ClientesPage'
import { FinanceiroPage } from '@/features/financeiro/pages/FinanceiroPage'
import { PainelPage } from '@/features/indicadores/pages/PainelPage'
import { LocacoesPage } from '@/features/locacoes/pages/LocacoesPage'
import { DisponibilidadePage } from '@/features/veiculos/pages/DisponibilidadePage'
import { VeiculosPage } from '@/features/veiculos/pages/VeiculosPage'

import { AppLayout } from './layout/AppLayout'
import { NotFoundPage } from './pages/NotFoundPage'

/**
 * Todas as rotas da aplicação. Cada módulo tem UMA rota de listagem;
 * cadastro, edição e exclusão acontecem em modal sobre ela.
 */
export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/painel" replace /> },
      { path: 'painel', element: <PainelPage /> },
      { path: 'clientes', element: <ClientesPage /> },
      { path: 'veiculos', element: <VeiculosPage /> },
      { path: 'disponibilidade', element: <DisponibilidadePage /> },
      { path: 'locacoes', element: <LocacoesPage /> },
      { path: 'financeiro', element: <FinanceiroPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
