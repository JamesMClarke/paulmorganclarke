const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export const ROUTES = [
  { href: `${BASE}/`, label: "Art" },
  { href: `${BASE}/about`, label: "About" },
] as const;

// Icons from https://icon-sets.iconify.design
export const SOCIAL = [
  {
    label: "Etsy",
    href: "https://www.etsy.com/uk/market/paul_morgan_clarke",
    icon: "simple-icons:etsy",
  },
  {
    label: "X",
    href: "https://x.com/PMorganClarke",
    icon: "simple-icons:x",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/paulmorgan.clarke",
    icon: "simple-icons:facebook",
  },
  {
    label: "Bluesky",
    href: "https://bsky.app/profile/pmorganclarke.bsky.social",
    icon: "simple-icons:bluesky",
  },
  {
    label: "Threads",
    href: "https://www.threads.com/@paulmorganclarke",
    icon: "simple-icons:threads",
  },
  {
    label: "Pinterest",
    href: "https://uk.pinterest.com/paulmorganc/",
    icon: "simple-icons:pinterest",
  },
  {
    label: "Email",
    href: "mailto:paulmorganclarke@hotmail.com",
    icon: "mdi:email-outline",
  },
] as const;

export const PERSONAL_INFO = {
  name: "Paul Morgan Clarke",
  title: "Paul Morgan Clarke",
  subtitle:
    "Paintings of the light and landscapes of the North East and the Lake District, in watercolour, egg tempera and acrylic.",
  role: "Artist & lecturer",
  contact: "mailto:paulmorganclarke@hotmail.com",
  contactLabel: "Get in touch",
  about: [
    "Paul Morgan Clarke was born in the North East of England and studied Fine Art in Sunderland. Since graduating he has combined lecturing at Sunderland College with working as a practising artist.",
    "His work has been exhibited in England, Wales, Scotland, Ireland and Norway, from the Northern Open Exhibition on Tyneside in 1986 to the Royal Institute of Painters in Watercolour at the Mall Galleries, London, and the Royal Scottish Academy, Edinburgh. He has won the John Laing prize, the Silver Longboat and a major prize sponsored by Shell UK, and his etchings were published by Macdonald Orbis in Learn to Print.",
    "His paintings are held in private collections. Whether the subject is a landscape or an interior, he aims to capture the mood and atmosphere created by the fall of light.",
  ],
} as const;

export const SEO_INFO = [
  {
    name: "description",
    content:
      "Paul Morgan Clarke — landscape and still-life paintings of the North East of England and the Lake District in watercolour, egg tempera and acrylic.",
  },
  {
    name: "keywords",
    content:
      "Paul Morgan Clarke, artist, watercolour, egg tempera, acrylic, landscape painting, Teesdale, Weardale, Lake District, Northumberland",
  },
  { name: "author", content: PERSONAL_INFO.name },
];
