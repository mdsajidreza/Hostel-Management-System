import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken } from './lib/jwt';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  console.log('🔥 Middleware running for:', pathname);
  
  // Public routes that don't require authentication
  const publicRoutes = ['/', '/auth'];
  
  // Skip middleware for static files and API auth routes
  if (
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/api/auth/') ||
    pathname.includes('.') ||
    publicRoutes.includes(pathname)
  ) {
    console.log('✅ Public route, allowing access:', pathname);
    return NextResponse.next();
  }
  
  // Get token from cookies
  const authToken = request.cookies.get('authToken');
  console.log('🍪 Auth token from cookies:', authToken ? 'Found' : 'Not found');
  
  // If no token, redirect to auth page
  if (!authToken?.value) {
    console.log('❌ No token found, redirecting to /auth');
    return NextResponse.redirect(new URL('/auth', request.url));
  }
  
  // Verify token
  try {
    const payload = await verifyToken(authToken.value);
    if (!payload) {
      console.log('❌ Invalid token, redirecting to /auth');
      const response = NextResponse.redirect(new URL('/auth', request.url));
      // Clear invalid cookie
      response.cookies.set('authToken', '', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        expires: new Date(0),
        path: '/'
      });
      return response;
    }
    
    console.log('✅ Valid token for user:', payload.email);
    
    // Add user info to headers for pages to access
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-user-id', payload.userId);
    requestHeaders.set('x-user-email', payload.email || '');
    requestHeaders.set('x-user-type', payload.userType);
    
    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });
    
  } catch (error) {
    console.error('❌ Token verification error:', error);
    const response = NextResponse.redirect(new URL('/auth', request.url));
    // Clear invalid cookie
    response.cookies.set('authToken', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      expires: new Date(0),
      path: '/'
    });
    return response;
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api/auth (authentication API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api/auth|_next/static|_next/image|favicon.ico).*)',
  ],
};
