import type { OrganizationMember } from "@/types/organization-member";

const executiveMembers: OrganizationMember[] = [
  {
    name: "Aashis Adhikari",
    role: "Founder & Director",
    bio: "Visionary behind ADXPS, passionate about connecting communities and driving innovation in express services.",
    imageUrl: "",
  },
  {
    name: "Ashish Shrestha",
    role: "Manager",
    bio: "Strategic leader at ADXPS, dedicated to streamlining operations, empowering teams, and delivering exceptional client experiences.",
    imageUrl: "",
  },
];

const adminMembers: OrganizationMember[] = [
  {
    name: "Saru Khadka",
    role: "Office Administrator",
    bio: "Organized backbone of ADXPS, committed to keeping operations running smoothly and ensuring every detail is handled with precision and care.",
    imageUrl: "",
  },
];

const itMembers = [
  {
    name: "Bibash Magar",
    role: "Full Stack Developer",
    bio: "Tech innovator at ADXPS, managing all things IT while crafting seamless digital solutions that keep our systems smart, secure, and future-ready.",
    imageUrl: "",
  },
];

const marketingMembers: OrganizationMember[] = [
  {
    name: "Sushma Khadka",
    role: "Social Media Handler",
    bio: "Digital storyteller managing our Facebook & Instagram presence with creativity and strategic thinking.",
    imageUrl: "",
  },
  {
    name: "Sujata Thapa",
    role: "Content Scheduler",
    bio: "Master of timing who ensures every post reaches our audience at the perfect moment for maximum impact.",
    imageUrl: "",
  },
];

const organizationMembers = {
  executive: executiveMembers,
  administration: adminMembers,
  it: itMembers,
  marketing: marketingMembers,
};

export { organizationMembers };
