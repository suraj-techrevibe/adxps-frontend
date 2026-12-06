import {
  ContentScopeEnum,
  SiteContentTypeEnum,
} from "@workspace/types/site-content";

export const SITE_CONTENT_SCOPES: ContentScopeEnum[] = [
  ContentScopeEnum.CORE,
  ContentScopeEnum.TRAVEL,
  ContentScopeEnum.CONSULT,
  ContentScopeEnum.EVENT,
  ContentScopeEnum.TAXATION,
  ContentScopeEnum.KIRTAN_SAANJH,
];

export const SITE_CONTENT_TYPES: SiteContentTypeEnum[] = [
  SiteContentTypeEnum.TERMS_OF_SERVICE,
  SiteContentTypeEnum.PRIVACY_POLICY,
  SiteContentTypeEnum.CHATBOT_ICON,
];

export function scopeLabel(scope: ContentScopeEnum): string {
  const labels: Record<ContentScopeEnum, string> = {
    [ContentScopeEnum.CORE]: "Core",
    [ContentScopeEnum.TRAVEL]: "Travel",
    [ContentScopeEnum.CONSULT]: "Consult",
    [ContentScopeEnum.EVENT]: "Event",
    [ContentScopeEnum.TAXATION]: "Taxation",
    [ContentScopeEnum.KIRTAN_SAANJH]: "Kirtan Saanjh",
  };
  return labels[scope];
}

export function scopeDomain(scope: ContentScopeEnum): string {
  const domains: Record<ContentScopeEnum, string> = {
    [ContentScopeEnum.CORE]: "adxps.com.au",
    [ContentScopeEnum.TRAVEL]: "travel.adxps.com.au",
    [ContentScopeEnum.CONSULT]: "consult.adxps.com.au",
    [ContentScopeEnum.EVENT]: "event.adxps.com.au",
    [ContentScopeEnum.TAXATION]: "tax.adxps.com.au",
    [ContentScopeEnum.KIRTAN_SAANJH]: "kirtan.adxps.com.au",
  };
  return domains[scope];
}

export function typeLabel(type: SiteContentTypeEnum): string {
  switch (type) {
    case SiteContentTypeEnum.PRIVACY_POLICY:
      return "Privacy Policy";
    case SiteContentTypeEnum.CHATBOT_ICON:
      return "Chatbot Icon";
    default:
      return "Terms & Conditions";
  }
}

export function effectiveDateToInput(value?: string): string {
  return value ? new Date(value).toISOString().slice(0, 10) : "";
}
