// components/PriceChart.tsx
'use client';

import { useEffect, useRef } from 'react';
import { createChart, ColorType, CandlestickSeries, LineSeries } from 'lightweight-charts';

interface PriceData {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
}

interface LineData {
  time: string;
  value: number;
}

interface ChartData {
  price: PriceData[];
  rs?: LineData[];
  rrs?: LineData[];
  sp500?: LineData[];
}

interface PriceChartProps {
  data: ChartData;
}

export default function PriceChart({ data }: PriceChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    // チャート作成
    const chart = createChart(chartContainerRef.current, {
      width: chartContainerRef.current.clientWidth,
      height: 400,
      layout: {
        background: { type: ColorType.Solid, color: '#0a0e27' },
        textColor: '#d1d4dc',
      },
      grid: {
        vertLines: { color: '#2a2e39' },
        horzLines: { color: '#2a2e39' },
      },
      rightPriceScale: {
        borderColor: '#2a2e39',
      },
      timeScale: {
        borderColor: '#2a2e39',
        timeVisible: true,
      },
    });

    // ローソク足シリーズ（左軸）
    const candlestickSeries = chart.addSeries(CandlestickSeries, {
      upColor: '#26a69a',
      downColor: '#ef5350',
      borderVisible: false,
      wickUpColor: '#26a69a',
      wickDownColor: '#ef5350',
    });
    candlestickSeries.setData(data.price);

    // RS ラインシリーズ（右軸）
    if (data.rs && data.rs.length > 0) {
      const rsSeries = chart.addSeries(LineSeries, {
        color: '#2962FF',
        lineWidth: 2,
        title: 'RS',
        priceScaleId: 'right',
      });
      rsSeries.setData(data.rs);
    }

    // RRS ラインシリーズ（右軸）
    if (data.rrs && data.rrs.length > 0) {
      const rrsSeries = chart.addSeries(LineSeries, {
        color: '#F23645',
        lineWidth: 2,
        title: 'RRS',
        priceScaleId: 'right',
      });
      rrsSeries.setData(data.rrs);
    }

    // S&P 500 ラインシリーズ（右軸）
    if (data.sp500 && data.sp500.length > 0) {
      const sp500Series = chart.addSeries(LineSeries, {
        color: '#FFB800',
        lineWidth: 2,
        title: 'S&P 500',
        priceScaleId: 'right',
      });
      sp500Series.setData(data.sp500);
    }

    // ウィンドウリサイズ対応
    const handleResize = () => {
      if (chartContainerRef.current) {
        chart.applyOptions({
          width: chartContainerRef.current.clientWidth,
        });
      }
    };

    window.addEventListener('resize', handleResize);

    // クリーンアップ
    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, [data]);

  return <div ref={chartContainerRef} style={{ width: '100%' }} />;
}