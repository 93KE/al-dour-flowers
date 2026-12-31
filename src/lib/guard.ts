import { redirect } from 'next/navigation';
import { prisma } from './prisma';
import { readSession } from './session';
import { hasPermission } from './roles';
export async function requireAdmin(permission?: string) {
  const session = await readSession();
  if (!session) redirect('/admin/login');
  const user = await prisma.user.findUnique({ where: { id: session.userId } });
  if (!user || !user.isActive || !['SUPER_ADMIN','PRODUCT_MANAGER','SUPPORT_AGENT','ORDER_MANAGER','REPORT_VIEWER'].includes(user.role)) redirect('/admin/login');
  if (permission && !hasPermission(user.role, permission)) redirect('/admin/forbidden');
  return user;
}
