import { content } from "./content";

const config = {
  title: content.title,
  description: {
    long: content.description,
    short:
      content.description,
  },
  keywords: [
    "Chirantha",
    "portfolio",
    "full-stack developer",
    "creative technologist",
    "web development",
    "3D animations",
    "interactive websites",
    "Coding Ducks",
    "The Booking Desk",
    "Ghostchat",
    "web design",
    "GSAP",
    "React",
    "Next.js",
    "Spline",
    "Framer Motion",
  ],
  author: "Chirantha K M",
  email: content.email,
  site: content.url,

  // for github stars button
  githubUsername: "chiranthakm-Dev",
  githubRepo: content.github,

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    linkedin: content.linkedin,
    instagram: "https://www.instagram.com/chiranth_k_m_?igsh=MXZrdzdlaHF6NHhuag%3D%3D&utm_source=qr",
    github: content.github,
  },
};
export { config };
