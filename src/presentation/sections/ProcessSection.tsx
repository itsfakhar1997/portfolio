import { ProcessExplorer } from '../components/process/ProcessExplorer';
import { Section } from '../components/ui/Section';
import { usePortfolio } from '../context/PortfolioContext';

export function ProcessSection() {
  return (
    <Section id="process" label="Process" icon="route" title="From problem to" accent="shipped product.">
      <ProcessExplorer steps={usePortfolio().getProcess()} />
    </Section>
  );
}
