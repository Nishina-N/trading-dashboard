// app/api/scores/latest/route.ts
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  try {
    const baseUrl = new URL(request.url).origin;
    const fileUrl = `${baseUrl}/data/scores/latest.json`;
    
    const response = await fetch(fileUrl);

    if (!response.ok) {
      return Response.json(
        { error: 'Scores not found' },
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
    console.error('Error fetching scores:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return Response.json(
      { error: 'Internal Server Error', details: errorMessage },
      { status: 500 }
    );
  }
}