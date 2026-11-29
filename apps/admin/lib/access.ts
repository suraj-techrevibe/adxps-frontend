import { User, hasAdminPortalAccess, isAgentRole } from "@workspace/types/user";
import { navLinks } from "@/constants/shared/nav-links";

export type AdminProfile = Pick<
  User,
  "role" | "authorizedModules" | "authorizedPermissions"
>;

const routePermissions: Array<[string, string]> = [
  ["/event-organizer-requests", "MANAGE_EVENTS"],
  ["/events/overview", "GET_EVENT_ANALYTICS"],
  ["/events", "MANAGE_EVENTS"],
  ["/event-bookings", "GET_EVENT_BOOKINGS"],
  ["/events/promotions", "GET_EVENTS"],
  ["/event-tickets", "MANAGE_EVENT_BOOKINGS"],
  ["/tax-filings", "GET_TAX_FILINGS"],
  ["/tax-expert-bookings", "GET_TAX_EXPERT_BOOKINGS"],
  ["/loan-inquiries", "GET_LOAN_INQUIRIES"],
  ["/travel-flight-deals", "MANAGE_TRAVEL_FLIGHT_DEALS"],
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
];

const routePermissionCandidates: Array<[string, string[]]> = [
  ["/agents/invite", ["CREATE_AGENTS"]],
  [
    "/agents",
    [
      "VIEW_AGENTS",
      "VIEW_EVENT_AGENTS",
      "VIEW_TRAVEL_AGENTS",
      "VIEW_CONSULT_AGENTS",
      "VIEW_TAXATION_AGENTS",
    ],
  ],
  ["/agent-activities", ["VIEW_AGENT_ACTIVITIES"]],
  // Admins get the analytics dashboard; agents get their own broker dashboard.
  ["/dashboard", ["GET_DASHBOARD_ANALYTICS", "VIEW_OWN_AGENT_ACTIVITIES"]],
  ["/my-clients", ["VIEW_OWN_CLIENTS"]],
];

function requiredPermissionsForPath(pathname: string) {
  if (pathname.includes("/v1/queues/admin")) return ["MANAGE_USERS"];

  const candidates = routePermissionCandidates.find(
    ([prefix]) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
  if (candidates) return candidates[1];

  const permission = routePermissions.find(
    ([prefix]) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  )?.[1];

  return permission ? [permission] : undefined;
}

function requiredPermissionForPath(pathname: string) {
  return requiredPermissionsForPath(pathname)?.[0];
}

/**
 * Paths that are only meaningful for agents, regardless of permissions.
 * SUPER_ADMIN holds every right (including VIEW_OWN_CLIENTS), so a pure
 * permission check would let admins into the broker views; these are gated
 * on the role instead.
 */
const agentOnlyPaths = ["/my-clients"];

function isAgentOnlyPath(pathname: string) {
  return agentOnlyPaths.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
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

  if (isAgentOnlyPath(sublink.url) && !isAgentRole(profile.role)) {
    return false;
  }

  const permission = requiredPermissionForPath(sublink.url);
  const permissions = requiredPermissionsForPath(sublink.url);
  return (
    Boolean(
      permissions?.some((required) => hasPermission(profile, required)),
    ) || (!permission && hasModuleAccess(profile, item.module))
  );
}

export function canAccessAdminPath(
  profile: AdminProfile | null | undefined,
  pathname: string,
) {
  if (!profile || !hasAdminPortalAccess(profile)) return false;
  // The create page is a distinct capability from viewing the directory.
  // This also lets a narrowly-scoped creator open the form without VIEW_AGENTS.
  if (pathname === "/agents/invite") {
    return hasPermission(profile, "CREATE_AGENTS");
  }
  if (isAgentOnlyPath(pathname) && !isAgentRole(profile.role)) return false;
  const item = navLinks.find(({ sublinks }) =>
    sublinks.some(
      ({ url }) => pathname === url || pathname.startsWith(`${url}/`),
    ),
  );
  const permissions = requiredPermissionsForPath(pathname);
  const allowedByPermission = Boolean(
    permissions?.some((required) => hasPermission(profile, required)),
  );
  return item
    ? canAccessNavItem(profile, item, pathname)
    : !permissions || allowedByPermission;
}

/**
 * First nav route the profile can actually open, in sidebar order.
 * Used as the post-login landing page so roles without dashboard access
 * (e.g. agents) don't get dropped on a 403 page.
 */
export function firstAccessibleAdminPath(
  profile: AdminProfile | null | undefined,
  fallback = "/dashboard",
) {
  if (!profile || !hasAdminPortalAccess(profile)) return fallback;

  for (const item of navLinks) {
    for (const sublink of item.sublinks) {
      if (sublink.url.startsWith("http")) continue;
      if (canAccessNavItem(profile, item, sublink.url)) return sublink.url;
    }
  }

  return fallback;
}
