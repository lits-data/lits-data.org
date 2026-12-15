export const site = {
  name: "LiTS",
  /** Title of the front page in search results and link previews */
  title: "LiTS · Lightweight Time Series",
  description:
    "LiTS (Lightweight Time Series) is an open, compact binary format for sensor and measurement data, small enough to be written by tiny microcontrollers.",
  /** GitHub organization */
  githubUrl: "https://github.com/lits-data",
  /** Default preview image for social media and chat apps (1200 × 630 px) */
  image: { src: "/og-image.png", alt: "LiTS logo: Lightweight Time Series" },
  /** Operator of the website, see imprint */
  organization: {
    name: "Libre Solar Technologies GmbH",
    url: "https://libre.solar",
  },
};

/** Repositories and the published work-in-progress specification */
export const links = {
  spec: "https://lits-data.github.io/lits-spec/",
  specText: "https://lits-data.github.io/lits-spec/draft-jaeger-lits.txt",
  specRepo: "https://github.com/lits-data/lits-spec",
  testVectors: "https://github.com/lits-data/lits-spec/tree/main/test-vectors",
  rust: "https://github.com/lits-data/lits-rs",
  benchmark: "https://github.com/lits-data/lits-rs/tree/main/benchmark",
  zephyr: "https://github.com/lits-data/lits-zephyr",
};

export const legalLinks = [
  // The imprint holds the only copy of the full address and contact details
  { label: "Contact / Imprint", href: "/imprint/" },
  { label: "Privacy", href: "/privacy/" },
];
