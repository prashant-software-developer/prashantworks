/**
 * Client quotes. Nothing here shows on the site until `approved` is true:
 * each draft goes to the client first, they edit it or write their own, and only their
 * approved words (with their name and role) are published. Never publish a quote a client hasn't approved.
 */
export type Testimonial = {
  quote: string;
  name: string;        // as the client wants it shown
  role: string;        // e.g. "Founder"
  company: string;
  caseSlug?: string;   // links the quote to its case study
  approved: boolean;
};

export const testimonials: Testimonial[] = [
  {
    quote: "Prashant turned our car repair bookings into a clean website and an admin our team actually uses. Clear updates, no surprises, and he delivered when he said he would.",
    name: "To confirm",
    role: "To confirm",
    company: "Regency Motor Group",
    caseSlug: "car-repair-booking-platform",
    approved: false,
  },
  {
    quote: "He understood how our recruiters work before designing anything, and the platform he built reflects that. Easy to work with and quick to act on feedback.",
    name: "To confirm",
    role: "To confirm",
    company: "Demand Recruitment Services",
    approved: false,
  },
  {
    quote: "Prashant moved our whole website over without losing anything, and it looks and feels like us. He explained every step in plain words.",
    name: "To confirm",
    role: "To confirm",
    company: "byWoman",
    approved: false,
  },
  {
    quote: "Fast, thoughtful and reliable. Prashant took a rough brief and came back with a landing page that does its job, and he cared about the result as much as we did.",
    name: "Jerald Lee",
    role: "To confirm",
    company: "The Growth Coach",
    approved: false,
  },
];

export const approvedTestimonials = testimonials.filter((t) => t.approved);
