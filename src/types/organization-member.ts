export type OrganizationMember = {
  name: string;
  role: string;
  imageUrl: string;
  bio: string;
  isTopLevel: boolean;
  children?: OrganizationMember[];
};
