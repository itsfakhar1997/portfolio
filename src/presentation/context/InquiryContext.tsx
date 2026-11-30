import { createContext, useContext, type ReactNode } from 'react';
import type { InquirySender } from '@domain/repositories/InquirySender';

const InquiryContext = createContext<InquirySender | null>(null);

export function InquiryProvider({ sender, children }: { sender: InquirySender; children: ReactNode }) {
  return <InquiryContext.Provider value={sender}>{children}</InquiryContext.Provider>;
}

export function useInquirySender(): InquirySender {
  const sender = useContext(InquiryContext);
  if (!sender) throw new Error('useInquirySender must be used inside <InquiryProvider>');
  return sender;
}
