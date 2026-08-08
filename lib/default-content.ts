export type Profile = {
  displayName: string; headline: string; bio: string; about: string;
  location: string; focus: string; availability: string; email: string;
  phone: string; whatsapp: string; githubUrl: string; linkedinUrl: string;
  photoUrl: string; cvUrl: string;
};

export type Skill = { name: string; level: string };
export type Project = {
  id: string; title: string; description: string; technologies: string;
  liveUrl: string; githubUrl: string; imageUrl: string;
};
export type SiteContent = { profile: Profile; skills: Skill[]; projects: Project[] };

export const defaultContent: SiteContent = {
  profile: {
    displayName: "Husnain Bhatti",
    headline: "Developer & Digital Creator",
    bio: "I design and build clean, useful digital experiences. Add your own introduction from the private admin dashboard.",
    about: "This space is ready for your story—your background, approach, experience and the kind of work you enjoy doing.",
    location: "Pakistan",
    focus: "Web & App Development",
    availability: "OPEN TO NEW OPPORTUNITIES",
    email: "", phone: "", whatsapp: "", githubUrl: "", linkedinUrl: "", photoUrl: "", cvUrl: "",
  },
  skills: [
    { name: "Frontend Development", level: "Web experiences" },
    { name: "UI / UX", level: "Clear interfaces" },
    { name: "Backend", level: "APIs & databases" },
    { name: "Problem Solving", level: "From idea to launch" },
  ],
  projects: [
    { id: "starter-1", title: "Your first project", description: "Add a short, useful description from Admin.", technologies: "NEXT.JS · SUPABASE", liveUrl: "", githubUrl: "", imageUrl: "" },
    { id: "starter-2", title: "Your second project", description: "Show visitors what you built and why it matters.", technologies: "WEB DEVELOPMENT", liveUrl: "", githubUrl: "", imageUrl: "" },
  ],
};
