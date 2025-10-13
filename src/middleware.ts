import { type NextRequest, NextResponse } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'

// Define public routes that don't require authentication
const publicRoutes = [
  '/',
  '/sign-in',
  '/sign-up',
  '/verify',
  '/api/webhooks',
]

// Check if path starts with any public route
function isPublicRoute(pathname: string) {
  return publicRoutes.some(route => {
    if (route === '/') return pathname === '/'
    if (pathname.startsWith('/@')) return true // Public creator pages
    return pathname.startsWith(route)
  })
}

export async function middleware(request: NextRequest) {
  // Update Supabase session
  const { supabaseResponse, user } = await updateSession(request)

  // Get pathname
  const pathname = request.nextUrl.pathname

  // Allow public routes
  if (isPublicRoute(pathname)) {
    return supabaseResponse
  }

  // Redirect to sign-in if not authenticated
  if (!user) {
    const redirectUrl = new URL('/sign-in', request.url)
    redirectUrl.searchParams.set('redirect', pathname)
    return NextResponse.redirect(redirectUrl)
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    // Skip Next.js internals and all static files
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
}
