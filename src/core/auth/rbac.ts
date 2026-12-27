export const ROLES = ["ADMIN", "MANAGER", "SUPPORT", "CUSTOMER"] as const;
export type Role = (typeof ROLES)[number];

export type Permission =
  | "dashboard:access"
  | "products:read"
  | "products:write"
  | "orders:read"
  | "orders:write"
  | "orders:refund"
  | "inventory:read"
  | "inventory:write"
  | "customers:read"
  | "customers:write"
  | "coupons:write"
  | "shipping:write"
  | "payments:read"
  | "payments:write"
  | "cms:write"
  | "staff:manage"
  | "analytics:read";

export const ROLE_PERMISSIONS: Readonly<Record<Role, readonly Permission[]>> = {
  ADMIN: [
    "dashboard:access",
    "products:read",
    "products:write",
    "orders:read",
    "orders:write",
    "orders:refund",
    "inventory:read",
    "inventory:write",
    "customers:read",
    "customers:write",
    "coupons:write",
    "shipping:write",
    "payments:read",
    "payments:write",
    "cms:write",
    "staff:manage",
    "analytics:read",
  ],
  MANAGER: [
    "dashboard:access",
    "products:read",
    "products:write",
    "orders:read",
    "orders:write",
    "inventory:read",
    "inventory:write",
    "customers:read",
    "coupons:write",
    "shipping:write",
    "payments:read",
    "cms:write",
    "analytics:read",
  ],
  SUPPORT: [
    "dashboard:access",
    "products:read",
    "orders:read",
    "orders:write",
    "inventory:read",
    "customers:read",
    "payments:read",
  ],
  CUSTOMER: [],
};

export function isRole(value: unknown): value is Role {
  return typeof value === "string" && (ROLES as readonly string[]).includes(value);
}

export function isStaffRole(role: Role): boolean {
  return role === "ADMIN" || role === "MANAGER" || role === "SUPPORT";
}

export function hasPermission(role: Role, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role].includes(permission);
}

export function hasAnyPermission(
  role: Role,
  permissions: readonly Permission[]
): boolean {
  return permissions.some((p) => hasPermission(role, p));
}

const ADMIN_ROUTE_PERMISSIONS: ReadonlyArray<{
  prefix: string;
  permission: Permission;
}> = [
  { prefix: "/dashboard/staff", permission: "staff:manage" },
  { prefix: "/dashboard/analytics", permission: "analytics:read" },
  { prefix: "/dashboard/payments", permission: "payments:read" },
  { prefix: "/dashboard/coupons", permission: "coupons:write" },
  { prefix: "/dashboard/shipping", permission: "shipping:write" },
  { prefix: "/dashboard/cms", permission: "cms:write" },
  { prefix: "/dashboard/inventory", permission: "inventory:read" },
  { prefix: "/dashboard/customers", permission: "customers:read" },
  { prefix: "/dashboard/products", permission: "products:read" },
  { prefix: "/dashboard/orders", permission: "orders:read" },
  { prefix: "/dashboard", permission: "dashboard:access" },
];

export function canAccessAdminPath(role: Role, pathname: string): boolean {
  const matched = ADMIN_ROUTE_PERMISSIONS.find((entry) =>
    pathname.startsWith(entry.prefix)
  );
  if (!matched) {
    return hasPermission(role, "dashboard:access");
  }
  return hasPermission(role, matched.permission);
}
