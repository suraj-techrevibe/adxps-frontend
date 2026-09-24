const eventColumnHeaders = {
  id: "S.N",
  slug: "Slug",
  title: "Title",
  description: "Description",
  categories: "Category",
  isFree: "Type",
  isExternalEvent: "External",
  cover: "Cover Image",
  venue: "Venue",
  schedule_occurrences: "Scheduled At",
  tickets: "Tickets",
  organizer: "Organizer",
  policy: "Policy",
  minimumAge: "Minimum Age",
  isTransferable: "Transferable",
  tags: "Tags",
  isFeatured: "Pinned",
  isEOM: "MOE",
  status: "Status",
  createdAt: "Created At",
  updatedAt: "Last Updated",
};

export const eventColumnHeaderMaps = new Map(
  Object.entries(eventColumnHeaders)
);
