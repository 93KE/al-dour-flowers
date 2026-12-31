import { Role } from '@prisma/client';
export const permissions = {
  [Role.SUPER_ADMIN]: ['staff:manage','products:read','products:write','prices:write','orders:read','orders:write','messages:read','messages:reply','reports:read','settings:write'],
  [Role.PRODUCT_MANAGER]: ['products:read','products:write','prices:write'],
  [Role.SUPPORT_AGENT]: ['messages:read','messages:reply'],
  [Role.ORDER_MANAGER]: ['orders:read','orders:write'],
  [Role.REPORT_VIEWER]: ['reports:read'],
  [Role.CUSTOMER]: ['orders:self','messages:self'],
  [Role.SELLER]: ['products:self','orders:self']
} as const;
export type Permission = typeof permissions[Role][number];
export function hasPermission(role: Role, permission: string) {
  return (permissions[role] as readonly string[]).includes(permission);
}
