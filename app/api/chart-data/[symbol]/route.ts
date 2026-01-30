// app/api/chart-data/[symbol]/route.ts
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ symbol: string }> }
) {
  const { symbol } = await context.params;

  try {
    const baseUrl = new URL(request.url).origin;
    
    // 絶対URLで呼び出し
    const stockResponse = await fetch(`${baseUrl}/api/stocks/${symbol}`);
    
    console.log('Stock fetch URL:', `${baseUrl}/api/stocks/${symbol}`);
    console.log('Stock response status:', stockResponse.status);
    
    if (!stockResponse.ok) {
      return Response.json(
        { error: 'Stock not found', symbol, status: stockResponse.status },
        { status: 404 }
      );
    }
    
    const stockData = await stockResponse.json();

    // S&P500データ取得
    const sp500Response = await fetch(`${baseUrl}/api/stocks/^GSPC`);
    const sp500Data = await sp500Response.json();

    // スコアデータ取得
    const scoresResponse = await fetch(`${baseUrl}/api/scores/latest`);
    const scoresData = await scoresResponse.json();
    
    const scores = scoresData.scores.find((s: any) => s.ticker === symbol);

    const response = {
      symbol,
      price: stockData.data.map((p: any) => ({
        time: p.date,
        open: p.open,
        high: p.high,
        low: p.low,
        close: p.close,
      })),
      rs: stockData.data.map((p: any) => ({
        time: p.date,
        value: scores?.rs || 50,
      })),
      rrs: stockData.data.map((p: any) => ({
        time: p.date,
        value: scores?.rrs || 0,
      })),
      sp500: sp500Data.data.map((p: any) => ({
        time: p.date,
        value: p.close,
      })),
      timestamp: new Date().toISOString(),
    };

    return Response.json(response);
  } catch (error) {
    console.error('Error fetching chart data:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return Response.json(
      { error: 'Failed to fetch chart data', details: errorMessage },
      { status: 500 }
    );
  }
}