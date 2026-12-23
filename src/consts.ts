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
    "Paul Morgan Clarke is a North East of England landscape and still-life artist and lecturer, known for painting scenes of Northumbria, Cumbria, and the North Pennines.",
  role: "Artist & lecturer",
  contact: "mailto:paulmorganclarke@hotmail.com",
  contactLabel: "Get in touch",
  about: [
    "Born in the North East of England, Paul studied Fine Art in Sunderland.",
    "Since graduating he has combined lecturing at Sunderland College and working as a practising artist.",
    "He has exhibited work in many exhibitions in England, Wales, Scotland, Ireland and Norway, from the Northern Open Exhibition on Tyneside in 1986 to the Royal Institute of Painters in Watercolour at the Mall Galleries, London and the Royal Scottish Academy, Edinburgh.",
    "Prizes awarded include the John Laing, the Silver Longboat, and a major prize sponsored by Shell UK. Paul has work in various private collections and his etchings have been published by Macdonald Orbis in Learn to Print.",
    "A consistent theme throughout Paul's work is his continuing desire to capture the mood and atmosphere created by the fall of light on his subject matter, be it landscape or interior.",
  ],
} as const;

export const SEO_INFO = [
  {
    name: "description",
    content:
      "Paul Morgan Clarke —  North East of England landscape and still-life artist and lecturer, known for painting scenes of Northumbria, Cumbria, and the North Pennines.",
  },
  {
    name: "keywords",
    content:
      "Paul Morgan Clarke, artist, watercolour, egg tempera, acrylic, landscape painting, Teesdale, Weardale, Lake District, Northumberland",
  },
  { name: "author", content: PERSONAL_INFO.name },
];
