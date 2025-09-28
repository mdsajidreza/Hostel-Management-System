import { SignJWT, jwtVerify } from 'jose';
import { NextRequest } from 'next/server';

// Ensure JWT_SECRET exists
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is required');
}

// Convert string secret to Uint8Array for jose
const secret = new TextEncoder().encode(JWT_SECRET);

export interface TokenPayload {
  userId: string;
  email: string;
  userType: string;
  iat?: number;
  exp?: number;
}

export async function signToken(payload: { userId: string; email: string; userType: string }): Promise<string> {
  if (!JWT_SECRET) {
    throw new Error('JWT_SECRET is not defined');
  }
  
  try {
    const token = await new SignJWT(payload)
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('7d')
      .sign(secret);
    
    console.log('✅ Token signed successfully for:', payload.email);
    return token;
  } catch (error: any) {
    console.error('❌ Token signing failed:', error.message);
    throw new Error('Failed to sign token');
  }
}

export async function verifyToken(token: string): Promise<TokenPayload | null> {
  if (!JWT_SECRET) {
    console.error('JWT_SECRET is not defined');
    return null;
  }
  
  try {
    const { payload } = await jwtVerify(token, secret);
    console.log('🔓 Token verified successfully for:', payload.email);
    return payload as unknown as TokenPayload;
  } catch (error: any) {
    console.error('🚫 JWT verification failed:', error.message);
    return null;
  }
}

export function getTokenFromRequest(request: NextRequest): string | null {
  // Try to get token from Authorization header
  const authHeader = request.headers.get('authorization');
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }

  // Try to get token from cookies
  const token = request.cookies.get('authToken')?.value;
  return token || null;
}

export function getTokenFromCookies(cookies: string): string | null {
  const match = cookies.match(/authToken=([^;]+)/);
  return match ? match[1] : null;
}
