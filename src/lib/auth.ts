import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';

const JWT_SECRET = process.env.JWT_SECRET || 'mverse_super_secret_jwt_key_2026_change_in_production';

export interface TokenPayload {
  userId: string;
  username: string;
  name: string;
  role: 'ADMIN' | 'TELECALLER';
}

export function hashPassword(password: string): string {
  const salt = bcrypt.genSaltSync(10);
  return bcrypt.hashSync(password, salt);
}

export function verifyPassword(password: string, hash: string): boolean {
  return bcrypt.compareSync(password, hash);
}

export function signToken(payload: TokenPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as TokenPayload;
  } catch (error) {
    return null;
  }
}

export async function getSessionUser(req?: NextRequest): Promise<TokenPayload | null> {
  let token: string | undefined;

  if (req) {
    const authHeader = req.headers.get('authorization');
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.substring(7);
    } else {
      token = req.cookies.get('mverse_token')?.value;
    }
  } else {
    const cookieStore = await cookies();
    token = cookieStore.get('mverse_token')?.value;
  }

  if (!token) return null;
  return verifyToken(token);
}

export async function requireAdmin(req?: NextRequest): Promise<TokenPayload | null> {
  const user = await getSessionUser(req);
  if (!user || user.role !== 'ADMIN') {
    return null;
  }
  return user;
}

export async function requireTelecallerOrAdmin(req?: NextRequest): Promise<TokenPayload | null> {
  const user = await getSessionUser(req);
  if (!user || (user.role !== 'ADMIN' && user.role !== 'TELECALLER')) {
    return null;
  }
  return user;
}
