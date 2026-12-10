import { NextResponse, type NextRequest } from 'next/server';
import { getManualMarkdownContent, type ManualType } from '@/services/health-service';

export async function GET(request: NextRequest) {
  const rawType = request.nextUrl.searchParams.get('tipo');
  const manualType: ManualType = rawType === 'monitor' ? 'monitor' : 'usuario';
  const markdown = await getManualMarkdownContent(manualType);
  return NextResponse.json({
    success: true,
    data: { markdown },
  });
}
