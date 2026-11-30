import { BrowserRouter } from 'react-router-dom';
import { createEndpointSender, formSubmitEndpoint } from '@infrastructure/messaging/endpointSender';
import { createStaticPortfolioRepository } from '@infrastructure/repositories/StaticPortfolioRepository';
import { InquiryProvider } from '@presentation/context/InquiryContext';
import { PortfolioProvider } from '@presentation/context/PortfolioContext';
import { AppRoutes } from './routes';

// The only place a concrete data source is chosen. Swap it here to use a CMS or API.
const repository = createStaticPortfolioRepository();

// Inquiries are emailed to the profile address. VITE_CONTACT_ENDPOINT can point elsewhere.
const inquirySender = createEndpointSender(
  import.meta.env.VITE_CONTACT_ENDPOINT || formSubmitEndpoint(repository.getProfile().email),
);

export function App() {
  return (
    <PortfolioProvider repository={repository}>
      <InquiryProvider sender={inquirySender}>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </InquiryProvider>
    </PortfolioProvider>
  );
}
