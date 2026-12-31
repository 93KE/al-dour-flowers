import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { createSession } from '@/lib/session';
const schema=z.object({email:z.string().email(),password:z.string().min(8),portal:z.enum(['admin','customer']).optional()});
export async function POST(req:Request){const form=await req.formData();const parsed=schema.safeParse({email:form.get('email'),password:form.get('password'),portal:form.get('portal')??'customer'});if(!parsed.success)return NextResponse.json({error:'بيانات الدخول غير صحيحة'}, {status:400});const user=await prisma.user.findUnique({where:{email:parsed.data.email}});if(!user||!user.isActive||!(await bcrypt.compare(parsed.data.password,user.passwordHash)))return NextResponse.json({error:'بيانات الدخول غير صحيحة'}, {status:401});const adminRoles=['SUPER_ADMIN','PRODUCT_MANAGER','SUPPORT_AGENT','ORDER_MANAGER','REPORT_VIEWER'];if(parsed.data.portal==='admin'&&!adminRoles.includes(user.role))return NextResponse.json({error:'هذا الحساب غير مخول لدخول الإدارة'}, {status:403});if(parsed.data.portal==='customer'&&adminRoles.includes(user.role))return NextResponse.json({error:'استخدم بوابة الإدارة'}, {status:403});await createSession({userId:user.id,role:user.role});return NextResponse.redirect(new URL(parsed.data.portal==='admin'?'/admin/dashboard':'/',req.url));}
