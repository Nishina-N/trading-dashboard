// app/page.tsx
'use client';

import { useState, useEffect } from 'react';
import PriceChart from '@/components/PriceChart';
import SymbolSelector from '@/components/SymbolSelector';

interface ChartDataResponse {
  symbol: string;
  price: { time: string; open: number; high: number; low: number; close: number }[];
  rs: { time: string; value: number }[];
  rrs: { time: string; value: number }[];
  sp500: { time: string; value: number }[];
  timestamp: string;
}

export default function Home() {
  const [selectedSymbol, setSelectedSymbol] = useState('AAPL');
  const [chartData, setChartData] = useState<ChartDataResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/chart-data/${selectedSymbol}`);
        const data = await response.json();
        setChartData(data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedSymbol]);

  if (loading || !chartData) {
    return (
      <div className="container">
        <header className="header">
          <h1>📈 Trading Dashboard</h1>
          <p>Loading...</p>
        </header>
      </div>
    );
  }

  return (
    <div className="container">
      <header className="header">
        <h1>📈 Trading Dashboard</h1>
        <p>S&P 500 Stock Chart with RS/RRS Indicators</p>
      </header>

      <div className="chart-container">
        <SymbolSelector 
          currentSymbol={selectedSymbol} 
          onSymbolChange={setSelectedSymbol} 
        />
        
        <h2>Price Chart - {selectedSymbol}</h2>
        <PriceChart data={chartData} />
        <div style={{ marginTop: '10px', display: 'flex', gap: '20px', fontSize: '14px' }}>
          <span>🟦 RS (Relative Strength)</span>
          <span>🟥 RRS (Relative Rank Strength)</span>
          <span>🟨 S&P 500</span>
        </div>
      </div>

      <div className="chart-container">
        <h2>Current Scores</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
          <div>
            <h3>RS (Relative Strength)</h3>
            <p style={{ color: '#2962FF', fontSize: '24px' }}>
              {chartData.rs[chartData.rs.length - 1]?.value.toFixed(1)}
            </p>
          </div>
          <div>
            <h3>RRS (Relative Rank Strength)</h3>
            <p style={{ color: '#F23645', fontSize: '24px' }}>
              {chartData.rrs[chartData.rrs.length - 1]?.value.toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}