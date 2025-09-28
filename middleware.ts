import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getTokenFromRequest, verifyToken } from './lib/jwt';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Public routes that don't require authentication
  const publicRoutes = ['/', '/auth'];
  const apiAuthRoutes = ['/api/auth/login', '/api/auth/register'];
  
  // Check if it's a public route
  if (publicRoutes.includes(pathname) || apiAuthRoutes.includes(pathname)) {
    return NextResponse.next();
  }
  
  // Get token from request
  const token = getTokenFromRequest(request);
  
  // If no token, redirect to auth page
  if (!token) {
    return NextResponse.redirect(new URL('/auth', request.url));
  }
  
  // Verify token
  const payload = verifyToken(token);
  if (!payload) {
    // Invalid token, clear cookie and redirect to auth
    const response = NextResponse.redirect(new URL('/auth', request.url));
    response.cookies.set('authToken', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      expires: new Date(0),
      path: '/'
    });
    return response;
  }
  
  // Token is valid, allow request to continue
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api/auth (authentication API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!api/auth|_next/static|_next/image|favicon.ico|public).*)',
  ],
};
