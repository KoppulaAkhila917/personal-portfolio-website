// Edit your details here. The whole site reads from this file.
export const profile = {
  name: "Akhila Koppula",
  role: "Full-Stack Developer",
  intro:
    "I am a 2026 Computer Science graduate from Hyderabad. I build responsive web apps with React.js and JavaScript, and I am looking for my first developer role.",
  avatar: "/avatar.svg",
  email: "koppulaakhila917@gmail.com",
  phone: "6281333394", // e.g. "+91 98765 43210"
  github: "KoppulaAkhila917",
  linkedin: "https://www.linkedin.com/in/akhila-koppula-467824275/",
  resumeFile: "/Akhila_Koppula_Resume.pdf",
  resumeDriveLink: "", // paste your Google Drive share link
  formEndpoint: "", // paste your Formspree URL, e.g. "https://formspree.io/f/abcd"
};

// Until a Drive link is added, "View Resume" opens the local PDF.
export const resumeViewLink = profile.resumeDriveLink || profile.resumeFile;
