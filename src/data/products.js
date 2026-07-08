/**
 * Real Guard Safe — static contact/marketing constants.
 *
 * Product & custom-model data now lives in Supabase (see supabase/schema.sql,
 * supabase/seed.sql, and src/hooks/useProducts.js) so it can be managed from
 * the admin panel. This file keeps only the constants that stay static:
 * contact info and the WhatsApp link builder.
 *
 *  WhatsApp prefill template:
 *    https://wa.me/919820257899?text=Hi%20Real%20Guard%20Safe%2C%20I%20want%20a%20quote%20for%20[MODEL]%20-%20Qty%3A%201%20-%20Location%3A%20Mumbai
 *
 *  TODO: confirm phone number with the client. Brief says +91 98202 57899;
 *        marketing collateral shows +91 80805 55580 / +91 98929 57899.
 */

export const WHATSAPP_NUMBER = "919820257899"; // primary, used for wa.me/<number>
export const PHONE_DISPLAY = "+91 98202 57899";

// Secondary numbers from the catalogue (shown in contact card)
export const SECONDARY_PHONES = [
  { display: "+91 80805 55580", tel: "+918080555580" },
  { display: "+91 98929 57899", tel: "+919892957899" },
];

export const EMAIL = "realguardsafe@gmail.com";

export const ADDRESS = {
  line1: "Shop No.1, Chandrakant Chakliwala Compound",
  line2: "Thakur Village, Kandivali East",
  city: "Mumbai",
  pin: "400101",
};

export const CATALOGUE_PDF = "/catalogue/Real-Guard-Catalogue.pdf";

export const buildWhatsAppLink = (model = "your model", qty = 1) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi Real Guard Safe, I want a quote for ${model} - Qty: ${qty} - Location: Mumbai`
  )}`;

// Real client list — extracted from catalogue page 4
export const clients = [
  "Mayfair", "Camlin", "Yes Bank", "Raymond", "Ramada", "Radisson",
  "Lodha Foundation", "UTI", "Vivo", "The Times of India",
  "Punjab National Bank", "Dharma Productions", "Australian Government",
  "Sharayu Toyota", "Spectra Motors", "De Beers", "Pilot", "Spykar",
  "The LaLiT", "Apollo", "Indian Oil", "Kohinoor Continental", "UK Realty",
  "Gandhi Automations", "Remson", "Sovereign", "Adamant Group",
  "Quality Kiosk", "Datamatics Financial", "Flemingo Duty Free",
];

// Why-Us bullets, lifted from catalogue Key Features section
export const whyUsPoints = [
  {
    title: "Dual locking system",
    body: "Electronic keypad plus inner mechanical key with 22 mm solid locking bolts.",
  },
  {
    title: "Burglary-resistant build",
    body: "2 mm steel body and 5 mm steel plate door — Mild Steel Grade 2062.",
  },
  {
    title: "5-Year warranty",
    body: "On electronic mechanism for selected models. Free service within Mumbai.",
  },
  {
    title: "Intelligent electronics",
    body: "Tamper guard, silent mode, last-open notification, low-battery indicator, inside LED.",
  },
  {
    title: "Custom sizes & finishes",
    body: "Bespoke dimensions and dual-colour epoxy powder coating. You think it, we make it.",
  },
];
