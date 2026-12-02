export type FaqItem = {
  q: string;
  a: string;
};

// TODO: Add two real FAQs per service once the client confirms warranty, visit charge, and response-time policies.
export const serviceFaqs: Record<string, FaqItem[]> = {};
