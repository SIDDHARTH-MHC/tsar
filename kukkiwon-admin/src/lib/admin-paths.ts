export const ADMIN_BASE = "/admin";

export const adminPaths = {
  dashboard: ADMIN_BASE,
  registrations: `${ADMIN_BASE}/registrations`,
  settings: `${ADMIN_BASE}/settings`,
  registrationDetail: (id: string) => `${ADMIN_BASE}/registrations/${id}`,
} as const;