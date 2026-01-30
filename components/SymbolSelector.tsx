// components/SymbolSelector.tsx
'use client';

interface SymbolSelectorProps {
  currentSymbol: string;
  onSymbolChange: (symbol: string) => void;
}

export default function SymbolSelector({ currentSymbol, onSymbolChange }: SymbolSelectorProps) {
  const symbols = [
    { value: 'AAPL', label: 'Apple Inc.' },
    { value: 'MSFT', label: 'Microsoft Corp.' },
    { value: 'GOOGL', label: 'Alphabet Inc.' },
    { value: 'AMZN', label: 'Amazon.com Inc.' },
    { value: 'NVDA', label: 'NVIDIA Corp.' },
    { value: 'TSLA', label: 'Tesla Inc.' },
    { value: 'META', label: 'Meta Platforms Inc.' },
  ];

  return (
    <div style={{ marginBottom: '20px' }}>
      <label htmlFor="symbol-select" style={{ marginRight: '10px', fontSize: '16px' }}>
        銘柄:
      </label>
      <select
        id="symbol-select"
        value={currentSymbol}
        onChange={(e) => onSymbolChange(e.target.value)}
        style={{
          padding: '8px 12px',
          fontSize: '16px',
          background: '#1a1f3a',
          color: '#ffffff',
          border: '1px solid #2a2e39',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        {symbols.map((symbol) => (
          <option key={symbol.value} value={symbol.value}>
            {symbol.value} - {symbol.label}
          </option>
        ))}
      </select>
    </div>
  );
}