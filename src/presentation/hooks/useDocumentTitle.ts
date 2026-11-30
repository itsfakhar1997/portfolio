import { useEffect } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export function useDocumentTitle(page?: string) {
  const { name, title } = usePortfolio().getProfile();
  useEffect(() => {
    document.title = page ? `${page} — ${name}` : `${name} — ${title}`;
  }, [page, name, title]);
}
