import { NextRequest, NextResponse } from 'next/server';
import { isAdminConfigured, isRequestAuthenticated } from '@/lib/admin-auth';
import { API_SECURITY_HEADERS } from '@/lib/security';
import { getConfiguredSettingsBackend } from '@/lib/server-settings';

export async function GET(req: NextRequest) {
  const configured = isAdminConfigured();
  const authenticated = configured ? isRequestAuthenticated(req) : false;

  const payload = authenticated
    ? {
        configured,
        authenticated,
        backend: getConfiguredSettingsBackend(),
      }
    : {
        configured,
        authenticated,
      };

  return NextResponse.json(payload, {
    status: 200,
    headers: {
      ...API_SECURITY_HEADERS,
      'Cache-Control': 'no-store',
    },
  });
}