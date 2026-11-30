import type { YearMonth } from '../../domain/entities/Career';
import type { PortfolioRepository } from '../../domain/repositories/PortfolioRepository';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const formatMonth = ({ year, month }: YearMonth) => `${MONTHS[month - 1]} ${year}`;

export const formatPeriod = (start: YearMonth, end?: YearMonth) =>
  `${formatMonth(start)} — ${end ? formatMonth(end) : 'Present'}`;

/** Newest role first. */
export const getTimeline = (repo: PortfolioRepository) =>
  [...repo.getExperience()].sort(
    (a, b) => b.start.year - a.start.year || b.start.month - a.start.month,
  );

export const getCurrentRole = (repo: PortfolioRepository) =>
  getTimeline(repo).find((role) => !role.end);
