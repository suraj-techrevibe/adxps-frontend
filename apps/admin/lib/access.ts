import { User, hasAdminPortalAccess } from "@workspace/types/user";
import { navLinks } from "@/constants/shared/nav-links";

export type AdminProfile = Pick<
  User,
  "role" | "authorizedModules" | "authorizedPermissions"
>;

const routePermissions: Array<[string, string]> = [
  ["/event-organizer-requests", "GET_EVENTS"],
  ["/events/overview", "GET_EVENT_ANALYTICS"],
  ["/events", "GET_EVENTS"],
  ["/event-bookings", "GET_EVENT_BOOKINGS"],
  ["/tax-filings", "GET_TAX_FILINGS"],
  ["/tax-expert-bookings", "GET_TAX_EXPERT_BOOKINGS"],
  ["/loan-inquiries", "GET_LOAN_INQUIRIES"],
  ["/travel-flight-deals", "GET_TRAVEL_FLIGHT_DEALS"],
  ["/travel-flight-bookings", "GET_TRAVEL_FLIGHT_BOOKINGS"],
  ["/travel-package-bookings", "GET_TRAVEL_PACKAGE_BOOKINGS"],
  ["/consult-appointment-bookings", "GET_CONSULT_APPOINTMENT_BOOKINGS"],
  ["/consult-instructor-bookings", "GET_CONSULT_INSTRUCTOR_BOOKINGS"],
  ["/currencies", "GET_CURRENCIES"],
  ["/careers", "GET_CAREERS"],
  ["/loyalty/transactions", "GET_LOYALTY_TRANSACTIONS"],
  ["/vouchers", "GET_VOUCHERS"],
  ["/kirtan-saanjh/volunteers", "GET_KIRTAN_SAANJH_VOLUNTEERS"],
  ["/kirtan-saanjh/partners", "GET_KIRTAN_SAANJH_PARTNERS"],
  ["/kirtan-saanjh/donations", "GET_KIRTAN_SAANJH_DONATIONS"],
  ["/kirtan-saanjh/updates", "GET_KIRTAN_SAANJH_COMMUNITY_UPDATES"],
  ["/kirtan-saanjh/content", "GET_KIRTAN_SAANJH_CONTENT"],
  ["/testimonials", "GET_TESTIMONIALS"],
  ["/users", "GET_USERS"],
  ["/roles", "GET_USERS"],
  ["/contact-submissions", "GET_CONTACT_SUBMISSIONS"],
  ["/site-content", "GET_SITE_CONTENT"],
  ["/activity", "VIEW_AUDIT_ACTIVITIES"],
  ["/dashboard", "GET_DASHBOARD_ANALYTICS"],
];

function requiredPermissionForPath(pathname: string) {
  if (pathname.includes("/v1/queues/admin")) return "MANAGE_USERS";
  return routePermissions.find(
    ([prefix]) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  )?.[1];
}

export function hasPermission(
  profile: AdminProfile | null | undefined,
  permission: string,
) {
  return Boolean(
    profile && profile.authorizedPermissions?.includes(permission),
  );
}

export function hasModuleAccess(
  profile: AdminProfile | null | undefined,
  module?: string,
) {
  if (!module) return true;
  return Boolean(profile && profile.authorizedModules?.includes(module));
}

export function canAccessNavItem(
  profile: AdminProfile | null | undefined,
  item: { module?: string; sublinks: Array<{ url: string }> },
  pathname: string,
) {
  if (!profile || !hasAdminPortalAccess(profile)) return false;

  const sublink = item.sublinks.find(
    ({ url }) => pathname === url || pathname.startsWith(`${url}/`),
  );
  if (!sublink) return true;

  const permission = requiredPermissionForPath(sublink.url);
  return (
    Boolean(permission && hasPermission(profile, permission)) ||
    (!permission && hasModuleAccess(profile, item.module))
  );
}

export function canAccessAdminPath(
  profile: AdminProfile | null | undefined,
  pathname: string,
) {
  if (!profile || !hasAdminPortalAccess(profile)) return false;
  const item = navLinks.find(({ sublinks }) =>
    sublinks.some(
      ({ url }) => pathname === url || pathname.startsWith(`${url}/`),
    ),
  );
  const permission = requiredPermissionForPath(pathname);
  return item
    ? canAccessNavItem(profile, item, pathname)
    : !permission || hasPermission(profile, permission);
}
