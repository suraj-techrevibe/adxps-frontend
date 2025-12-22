import axios from "axios";

import { Career } from "@workspace/types/career";

async function getPublicCareerBySlug(slug: string) {
  try {
    const url = `${process.env.NEXT_PUBLIC_DOMAIN_API}/careers/public/${slug}`;

    const res = await axios.get<Career>(url);
    return res.data;
  } catch {
    return null;
  }
}

export { getPublicCareerBySlug };
