import { createContext, useContext, type ReactNode } from 'react';
import type { PortfolioRepository } from '@domain/repositories/PortfolioRepository';

const PortfolioContext = createContext<PortfolioRepository | null>(null);

export function PortfolioProvider({ repository, children }: { repository: PortfolioRepository; children: ReactNode }) {
  return <PortfolioContext.Provider value={repository}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio(): PortfolioRepository {
  const repository = useContext(PortfolioContext);
  if (!repository) throw new Error('usePortfolio must be used inside <PortfolioProvider>');
  return repository;
}
