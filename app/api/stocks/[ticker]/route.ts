// app/api/stocks/[ticker]/route.ts
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ ticker: string }> }
) {
  // paramsをawaitで取得
  const { ticker } = await context.params;

  try {
    const baseUrl = new URL(request.url).origin;
    const fileUrl = `${baseUrl}/data/stocks/${ticker}.json`;
    
    console.log('Fetching:', fileUrl);
    
    const response = await fetch(fileUrl);
    
    console.log('Response status:', response.status);

    if (!response.ok) {
      return Response.json(
        { error: 'Stock not found', url: fileUrl, status: response.status },
        { status: 404 }
      );
    }

    const data = await response.json();

    return Response.json(data, {
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch (error) {
    console.error('Error fetching stock data:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return Response.json(
      { error: 'Internal Server Error', details: errorMessage },
      { status: 500 }
    );
  }
}