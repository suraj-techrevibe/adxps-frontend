import { OrganizationMember } from "@/types/organization-member";

export const organizationCharts: OrganizationMember = {
  name: "Aashis Adhikari",
  role: "Founder & Director",
  bio: "Visionary behind ADXPS, passionate about connecting communities and driving innovation in express services.",
  imageUrl:
    "https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=600",
  isTopLevel: true,
  children: [
    {
      name: "Sumi",
      role: "Content Creator",
      bio: "Creative genius who designs engaging daily content that brings our brand to life across all platforms.",
      imageUrl:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600",
      isTopLevel: false,
    },
    {
      name: "Saru",
      role: "Social Media Manager",
      bio: "Digital storyteller managing our Facebook & Instagram presence with creativity and strategic thinking.",
      imageUrl:
        "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=600",
      isTopLevel: false,
    },
    {
      name: "Suju",
      role: "Content Scheduler",
      bio: "Master of timing who ensures every post reaches our audience at the perfect moment for maximum impact.",
      imageUrl:
        "https://images.pexels.com/photos/2613260/pexels-photo-2613260.jpeg?auto=compress&cs=tinysrgb&w=600",
      isTopLevel: false,
    },
  ],
};
