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
        name: "Aashish Adhikari",
        role: "CEO & Founder",
        avatar:
          "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNtqInT5WQV3HATceW7Uf05v1CSaNu9wmoPsFg",
        socials: {
          linkedin: "https://www.linkedin.com/in/ad7aashis",
        },
      },
    ],
  },

  {
    name: "Managing Directors",
    members: [
      {
        name: "Aashish Shrestha",
        role: "Manager",
        avatar:
          "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNjdcmV0CY8I2r4eVwQt3CT6AnWdkPO7LsHvNu",
        socials: {
          linkedin: "https://www.linkedin.com/company/ad-express-services",
        },
      },

      {
        name: "Saru Khadka",
        role: "Office Admin",
        avatar:
          "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNernF4WJZXQDdt2ifGUyj0MgY3OKR5PxaTS9b",
        socials: {
          linkedin: "https://www.linkedin.com/in/saru-khadka-75931a2a3",
        },
      },

      {
        name: "Bibash Magar",
        role: "IT Head",
        avatar:
          "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNPby6auXMrn4F2LaRSsix03fdUWV7ThEQbeAD",
        socials: {
          linkedin: "https://www.linkedin.com/in/bibashmgr",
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
          "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNCXa1DQI9MmkE7pJoV0dWzayZvCGhKLsUtDbP",
        socials: {
          linkedin: "https://www.linkedin.com/in/sony-khadka-398a69267",
        },
      },

      {
        name: "Barsha Karki",
        role: "UI/UX Designer",
        avatar:
          "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNwRnRMhLAy2EfkN0X8qcPHnd14VzGepYSFLht",
        socials: {
          linkedin: "https://www.linkedin.com/in/barsha-karki-webdesign",
        },
      },

      {
        name: "Sisir Regmi",
        role: "Event Planner",
        avatar:
          "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNdRbbT8hIpFQeUT65umsZY7c3LDtjvhVC8kWJ",
        socials: {
          linkedin: "https://www.linkedin.com/company/ad-express-services",
        },
      },

      {
        name: "Sushma Khadka",
        role: "Social Media Handler",
        avatar:
          "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNayf6uYjcbDRNwdhsYeLSMWQ3ml0Auy465j8o",
        socials: {
          linkedin: "https://www.linkedin.com/in/sushma-khadka-83106431a",
        },
      },

      {
        name: "Bindesh Adhikari",
        role: "Marketing Officer",
        avatar:
          "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNtSXJ3TWQV3HATceW7Uf05v1CSaNu9wmoPsFg",
        socials: {
          linkedin: "https://www.linkedin.com/company/ad-express-services",
        },
      },
    ],
  },
];

export { departments, type Department, type TeamMember };
