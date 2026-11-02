const userColumnHeaders = {
  id: "S.N",
  name: "Name",
  email: "Email",
  phone: "Phone",
  role: "Role",
  avatar: "Avatar",
  isEmailVerified: "Status",
  invitationStatus: "Invitation",
  isPhoneVerified: "Phone Status",
  createdAt: "Joined",
  updatedAt: "Last Updated",
};

export const userColumnHeaderMaps = new Map(Object.entries(userColumnHeaders));
