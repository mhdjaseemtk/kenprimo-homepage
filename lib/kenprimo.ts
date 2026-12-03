export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (p: string) => `${BASE}${p}${p.startsWith("/illustrations/") ? "?v=blue3" : ""}`;

export const contact = {
  phone: "+91 99464 47766",
  phoneHref: "tel:+919946447766",
  whatsapp: "https://wa.me/919946447766",
  email: "contact@kenprimo.com",
  address: "43/2781 (B), SRM Road, Cochin-18, Kerala, India",
};

export const nav = [
  { href: "#company", label: "Company" },
  { href: "#services", label: "Services" },
  { href: "#industries", label: "Industries" },
  { href: "#work", label: "Our Clients" },
  { href: "#kenweb", label: "Kenweb 360" },
  { href: "#contact", label: "Contact" },
];

export const clients = [
  "PORSCHE",
  "LG",
  "alizz bank",
  "SAJ Hotels & Resorts",
  "FamilyFIRST",
  "Sultan Bin Zayed Centre",
  "Himatrix",
  "EXNAWA",
];

export type Tone = "gray" | "yellow" | "ink" | "blue";

export const services: {
  top: string;
  bottom: string;
  tone: Tone;
  img: string;
  items: string[];
}[] = [
  { top: "Brand", bottom: "strategy & design", tone: "gray", img: "/illustrations/card-pic1.png", items: ["Brand Strategy", "Brand Design & Copywriting", "Brand Positioning", "Rebranding"] },
  { top: "Web design &", bottom: "development", tone: "yellow", img: "/illustrations/card-pic2.png", items: ["Responsive Websites", "E-Commerce Websites", "Custom Web Applications", "Domain & Hosting"] },
  { top: "Social media", bottom: "marketing", tone: "ink", img: "/illustrations/card-pic3.png", items: ["Social Media Marketing", "Social Media Advertising", "Reputation Management", "Brand Marketing"] },
  { top: "Email marketing", bottom: "& automation", tone: "gray", img: "/illustrations/card-pic4.png", items: ["Email Campaigns", "Marketing Automation", "Lead Nurturing", "CRM Integration"] },
  { top: "SEO &", bottom: "content", tone: "gray", img: "/illustrations/card-pic5.png", items: ["Search Engine Optimization", "Content Marketing", "Google Advertising", "Marketing Strategy"] },
  { top: "Apps &", bottom: "AI solutions", tone: "ink", img: "/illustrations/card-pic6.png", items: ["Mobile App Development", "AI Solutions", "Analytics & Reporting", "Brand Management"] },
];

export const pillars = [
  {
    title: "Brand",
    lede: "From “own label” to “own brand”. It’s about showing you care.",
    detail:
      "We blend strategy, design and technology to co-create brands, positioning identities and packaging to stand out from competitors.",
  },
  {
    title: "Digital",
    lede: "Digital is just the platform. We combine technology to transform.",
    detail:
      "Data insights plus design thinking: digital roadmaps, new websites and apps that turn visitors into customers.",
  },
  {
    title: "Marketing",
    lede: "Attract new customers, grow your client base and build relationships.",
    detail:
      "Digital experience, analytics and creative talent combined into marketing that delivers measurable results.",
  },
];

export const industries = [
  { title: "Food & Beverage", detail: "Menus, ordering and social campaigns that fill tables and grow repeat orders." },
  { title: "Health", detail: "Trust-first websites and patient-acquisition campaigns for clinics and medical centres." },
  { title: "Manufacturing", detail: "B2B websites, catalogues and lead generation that reach distributors worldwide." },
  { title: "Travel", detail: "Booking-ready sites and destination marketing for hotels, resorts and tour operators." },
  { title: "Logistics", detail: "Clear, credible digital presence and enquiry funnels for logistics and freight firms." },
  { title: "Retail & Shops", detail: "E-commerce stores, Google Shopping and social ads that turn browsers into buyers." },
];

export const cases = [
  { img: "/clients/porsche.webp", client: "Porsche", tag: "Automotive · Germany", text: "Digital support for one of the most successful sports car manufacturers in the world." },
  { img: "/clients/alizz.webp", client: "Alizz Bank", tag: "Banking · Oman", text: "Brand and digital work for one of the first dedicated Islamic banks in Oman." },
  { img: "/clients/saj.webp", client: "Saj Hotels & Resorts", tag: "Hospitality · Kerala", text: "Online presence for a 5-star luxury resort and hotel group in God’s Own Country." },
  { img: "/clients/lg.webp", client: "LG", tag: "Electronics · Global", text: "Campaigns for a leader in consumer electronics, home appliances and mobile." },
  { img: "/clients/familyfirst.webp", client: "FamilyFIRST Medical Center", tag: "Healthcare · Dubai", text: "Digital marketing for pediatric, obstetric and general medical care in Dubai." },
  { img: "/clients/sbzc.webp", client: "Sultan Bin Zayed Centre", tag: "Culture · Abu Dhabi", text: "Digital presence for a centre promoting cultural awareness and national identity since 2003." },
];

export const steps = [
  { title: "Consultation", text: "A free first call to understand your business, goals, customers and competitors, and where the quickest growth is." },
  { title: "Research & strategy", text: "We audit your brand and online presence, then build a clear Kenweb 360 roadmap with goals you can measure." },
  { title: "Brand & design", text: "Identity, messaging and website design crafted around your customers, reviewed with you at every step." },
  { title: "Build & launch", text: "Fast, responsive, SEO-ready websites, stores and apps, tested on every device before going live." },
  { title: "Marketing & growth", text: "SEO, Google Ads, social media and email campaigns that bring in enquiries from day one." },
  { title: "Measure & improve", text: "Monthly reports and continuous optimisation, so your results keep improving month after month." },
];

export const testimonials = [
  { quote: "The team was thoroughly professional from start to finish. With KENPRIMO’s support, our website came out exactly as we expected.", name: "Jai Shankar", role: "Ex-Navy Officer · EXNAWA, India" },
  { quote: "KENPRIMO is an ideal partner for web marketing and design. They implemented our CRM solution in record time.", name: "Nadeer Ali", role: "Himatrix Middle East FZCO, UAE" },
];

export const faqs = [
  { q: "What does Kenweb 360 include?", a: "Kenweb 360 brings brand, website and marketing together under one team: strategy, identity, a responsive website, SEO, social media and ads, with monthly reporting." },
  { q: "Do you work with businesses outside India?", a: "Yes. Alongside our Kochi headquarters we have offices in Dubai, Kuala Lumpur, Singapore and London, and serve clients across Asia, the Middle East and Europe." },
  { q: "How long does a new website take?", a: "Most business websites go live in 3 to 6 weeks, depending on pages, content and integrations. You get a clear timeline at kickoff." },
  { q: "Can you take over our existing website and marketing?", a: "Absolutely. We audit what you have, keep what works, and improve the rest, from hosting and SEO to ad accounts and social media." },
  { q: "How do we get started?", a: "Book a free consultation by phone, WhatsApp or the form below. We’ll come back with ideas and a proposal tailored to your goals." },
];

export const offices = [
  { city: "Kochi, India", tag: "Headquarters", lines: ["43/2781 (B), SRM Road,", "Cochin-18, Kerala"] },
  { city: "Dubai, UAE", lines: ["1405, 14th Floor, Regal Tower,", "Business Bay, P.O. Box 238267"] },
  { city: "Kuala Lumpur, Malaysia", lines: ["G1, 8 Petaling, Jalan Radin 5,", "Bandar Baru Sri Petaling 57000"] },
  { city: "Singapore", lines: ["12 Marina Boulevard, #17-01 Tower 3,", "Marina Bay Financial Centre 018982"] },
  { city: "London, UK", lines: ["7A Lower Grosvenor Place,", "Westminster, London SW1W 0EN"] },
];
