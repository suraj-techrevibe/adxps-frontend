import { z } from "zod";

export enum ContentScopeEnum {
  CORE = "CORE",
  TRAVEL = "TRAVEL",
  CONSULT = "CONSULT",
  EVENT = "EVENT",
  TAXATION = "TAXATION",
  KIRTAN_SAANJH = "KIRTAN_SAANJH",
}

export enum SiteContentTypeEnum {
  TERMS_OF_SERVICE = "TERMS_OF_SERVICE",
  PRIVACY_POLICY = "PRIVACY_POLICY",
  CHATBOT_ICON = "CHATBOT_ICON",
}

export type SiteContent = {
  id: string;
  scope: ContentScopeEnum;
  type: SiteContentTypeEnum;
  title: string;
  slug: string;
  body: string;
  effectiveDate?: string;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
};

export const contentScopeSchema = z.nativeEnum(ContentScopeEnum);
export const siteContentTypeSchema = z.nativeEnum(SiteContentTypeEnum);

export type ContentScope = `${ContentScopeEnum}`;
export type SiteContentType = `${SiteContentTypeEnum}`;

export type FAQ = {
  id: string;
  scope: ContentScopeEnum;
  legacyId: string;
  question: string;
  answer: string;
  sortOrder: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
};
