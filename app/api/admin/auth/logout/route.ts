import { NextRequest, NextResponse } from 'next/server';
import { requireAdminAuth } from '@/lib/admin-auth-guard';
import { signOut } from '@/lib/auth';
import { clearCSRFToken, verifyCSRFToken } from '@/lib/csrf';

export async function POST(request: NextRequest) {
  try {
    // Require authentication to logout
    const auth = await requireAdminAuth(request);
    if (!auth.authenticated) {
      return auth.response!;
    }

    const csrfToken = request.headers.get('x-csrf-token');
    if (!(await verifyCSRFToken(csrfToken))) {
      return NextResponse.json({ error: 'Invalid CSRF token' }, { status: 403 });
    }

    await signOut();
    await clearCSRFToken();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[INTERNAL] Logout error:', error);
    return NextResponse.json(
      { error: 'An error occurred while processing your request' },
      { status: 500 }
    );
  }
}
