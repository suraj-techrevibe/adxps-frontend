const eventColumnHeaders = {
  id: "S.N",
  slug: "Slug",
  title: "Title",
  description: "Description",
  categories: "Category",
  isFree: "Type",
  cover: "Cover Image",
  venue: "Venue",
  schedule_occurrences: "Scheduled At",
  tickets: "Tickets",
  organizer: "Organizer",
  refundPolicy: "Refund Policy",
  minimumAge: "Minimum Age",
  isTransferable: "Transferable",
  tags: "Tags",
  isFeatured: "Pinned",
  status: "Status",
  createdAt: "Created At",
  updatedAt: "Last Updated",
};

export const eventColumnHeaderrMaps = new Map(
  Object.entries(eventColumnHeaders)
);
