type TeamMember = {
  name: string;
  role: string;
  avatar: string;
  socials: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
  };
};

type Department = {
  name: string;
  members: TeamMember[];
};

const departments: Department[] = [
  {
    name: "Directors",
    members: [
      {
        name: "Aasish Adhikari",
        role: "CEO & Founder",
        avatar:
          "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNhv33D4p3B2OFvNa4VC7UEWMchizoJmIApluR",
        socials: {
          facebook: "https://facebook.com",
          instagram: "https://instagram.com",
          linkedin: "https://linkedin.com",
        },
      },
    ],
  },

  {
    name: "Managing Directors",
    members: [
      {
        name: "Aasish Shrestha",
        role: "Manager",
        avatar:
          "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNx7gXtjlG5zfw0PSrhmg9ci4V3HTLsCnM1Fov",
        socials: {
          facebook: "https://facebook.com",
          instagram: "https://instagram.com",
          linkedin: "https://linkedin.com",
        },
      },

      {
        name: "Saru Khadka",
        role: "Office Admin",
        avatar:
          "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNoHfafaiw06ayiHzsGNLgkSAWeVB7FMhR9xXn",
        socials: {
          facebook: "https://facebook.com",
          instagram: "https://instagram.com",
          linkedin: "https://linkedin.com",
        },
      },

      {
        name: "Bibash Magar",
        role: "IT Head",
        avatar:
          "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNJJqsBBNQmhidjqwE56PKJSeR7CIgVpYu4nr8",
        socials: {
          facebook: "https://facebook.com",
          instagram: "https://instagram.com",
          linkedin: "https://linkedin.com",
        },
      },
    ],
  },

  {
    name: "Core teams",
    members: [
      {
        name: "Sony Khadka",
        role: "Accountant",
        avatar:
          "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNzpSBLRMBLpCrAdnsMUy3zSD1kwo9VRIlZhj5",
        socials: {
          facebook: "https://facebook.com",
          instagram: "https://instagram.com",
          linkedin: "https://linkedin.com",
        },
      },

      {
        name: "Barsha Karki",
        role: "UI/UX Designer",
        avatar:
          "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNRFsknHxLvaDgkG568NrxUbO213t4JwEqMRTm",
        socials: {
          facebook: "https://facebook.com",
          instagram: "https://instagram.com",
          linkedin: "https://linkedin.com",
        },
      },

      {
        name: "Sisir Regmi",
        role: "Event Planner",
        avatar:
          "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNC13RXxI9MmkE7pJoV0dWzayZvCGhKLsUtDbP",
        socials: {
          facebook: "https://facebook.com",
          instagram: "https://instagram.com",
          linkedin: "https://linkedin.com",
        },
      },

      {
        name: "Sushma Khadka",
        role: "Social Media Handler",
        avatar:
          "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNGH7r3ew4KXpsTAhqznkG95cewCvWDm7Pf38o",
        socials: {
          facebook: "https://facebook.com",
          instagram: "https://instagram.com",
          linkedin: "https://linkedin.com",
        },
      },
    ],
  },
];

export { departments, type Department, type TeamMember };
