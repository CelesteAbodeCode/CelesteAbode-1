import { NextRequest, NextResponse } from 'next/server';
import { getHealthCheck } from '@/lib/monitoring';

export async function GET(request: NextRequest) {
  const secret = process.env.HEALTH_CHECK_SECRET?.trim();
  const provided = request.headers.get('x-health-token');
  if (!secret || provided !== secret) {
    return NextResponse.json({ status: 'ok' });
  }

  try {
    const health = await getHealthCheck();
    
    const statusCode = health.status === 'healthy' ? 200 : health.status === 'degraded' ? 200 : 503;
    
    return NextResponse.json(health, { status: statusCode });
  } catch (error) {
    console.error('Health check error:', error);
    return NextResponse.json(
      {
        status: 'unhealthy',
        timestamp: new Date().toISOString(),
        error: 'Health check failed',
      },
      { status: 503 }
    );
  }
}

