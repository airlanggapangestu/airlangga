// Personal profile content.
// Replace every value marked PLACEHOLDER with your real information.

export const profile = {
  name: "Airlangga Pangestu",
  title: "Full-Stack Software Engineer",
  location: "Bandung, Indonesia",
  // PLACEHOLDER: replace with your photo, e.g. '/images/profile.jpg' (file lives in public/images/)
  photo: "/images/profile2.jpeg",
  photoAlt: "Portrait of Airlangga Pangestu",
  // Rendered as separate paragraphs in the About Me section.
  about: [
    "Hey! I'm Rangga, a software engineer passionate about building innovative and impactful digital solutions.",
    "I'm passionate about writing clean code, learning new things, and developing applications with a focus on functionality, usability, and thoughtful design.",
    "I'm currently a final-year Software Engineering student at SMK Medikacom Bandung, with a strong interest in software development",
  ],
  skills: [
    "React JS",
    "JavaScript",
    "PHP",
    "Laravel",
    "Golang",
    "MySQL",
    "PostgreSQL",
    "Node JS",
    "C#",
  ],
  // icon: 'github' | 'linkedin' | 'website' | 'email'
  // Set `href` to '' to hide an optional link (e.g. website).
  socialLinks: [
    // PLACEHOLDER: replace with your GitHub profile URL
    {
      label: "GitHub",
      icon: "github",
      href: "https://github.com/airlanggapangestu",
      external: true,
    },
    // PLACEHOLDER: replace with your LinkedIn profile URL
    {
      label: "LinkedIn",
      icon: "linkedin",
      href: "https://www.linkedin.com/in/airlangga-pangestu",
      external: true,
    },
    // Optional: personal website. Leave empty to hide.
    { label: "Website", icon: "website", href: "", external: true },
    // PLACEHOLDER: replace with your contact email
    {
      label: "Email",
      icon: "email",
      href: "mailto:airlanggapangestuu@gmail.com",
      external: false,
    },
  ],
  copyright: "2026 © Airlangga Pangestu — All rights reserved.",
};
