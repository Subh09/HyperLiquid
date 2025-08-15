import React, { useState, useEffect } from "react";
import { cn } from "../utils/cn";
import { TrendingUp, TrendingDown, Activity, DollarSign, BarChart3 } from "lucide-react";
import { hyperliquidAPI } from "../services/hyperliquidAPI";

interface LiveTradingDataProps {
  userAddress: string;
  favoriteMarkets: string[];
}

export function LiveTradingData({ userAddress, favoriteMarkets }: LiveTradingDataProps) {
  const [tradingData, setTradingData] = useState<any>(null);
  const [marketData, setMarketData] = useState<any>({});
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        // Fetch trading data and market data in parallel
        const [tradingResult, marketResult] = await Promise.all([
          hyperliquidAPI.getTradingData(userAddress),
          hyperliquidAPI.getMarketData(favoriteMarkets)
        ]);

        setTradingData(tradingResult);
        setMarketData(marketResult);
        setLastUpdate(new Date());
      } catch (error) {
        console.error('Error fetching live trading data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();

    // Set up real-time updates every 30 seconds
    const interval = setInterval(fetchData, 30000);

    // Subscribe to WebSocket updates
    hyperliquidAPI.subscribeToUpdates((data) => {
      if (data.type === 'price_update' && data.market) {
        setMarketData((prev: any) => ({
          ...prev,
          [data.market]: {
            ...prev[data.market],
            price: data.price,
            change24h: data.change24h
          }
        }));
      }
    });

    return () => {
      clearInterval(interval);
      hyperliquidAPI.unsubscribe();
    };
  }, [userAddress, favoriteMarkets]);

  if (isLoading) {
    return (
      <div className="bg-surface border border-border rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="w-5 h-5 text-blue-400 animate-pulse" />
          <h3 className="text-lg font-semibold text-text">Live Trading Data</h3>
        </div>
        <div className="space-y-4">
          <div className="animate-pulse">
            <div className="h-4 bg-bg1 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-bg1 rounded w-1/2"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!tradingData) {
    return (
      <div className="bg-surface border border-border rounded-xl p-6">
        <div className="text-center text-textSecondary">
          <BarChart3 className="w-12 h-12 mx-auto mb-4 text-gray-500" />
          <p>No trading data available</p>
        </div>
      </div>
    );
  }

  const formatCurrency = (value: string) => {
    const num = parseFloat(value.replace(/[$,]/g, ''));
    if (isNaN(num)) return value;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }).format(num);
  };

  const formatPercentage = (value: string) => {
    const num = parseFloat(value.replace('%', ''));
    if (isNaN(num)) return value;
    return `${num >= 0 ? '+' : ''}${num.toFixed(2)}%`;
  };

  const getChangeColor = (change: string) => {
    const num = parseFloat(change.replace('%', ''));
    if (isNaN(num)) return 'text-textSecondary';
    return num >= 0 ? 'text-green-400' : 'text-red-400';
  };

  return (
    <div className="bg-surface border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-blue-400" />
          <h3 className="text-lg font-semibold text-text">Live Trading Data</h3>
        </div>
        <div className="text-xs text-textSecondary">
          Last updated: {lastUpdate.toLocaleTimeString()}
        </div>
      </div>

      {/* Portfolio Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-bg1 rounded-lg p-4 text-center">
          <div className="text-sm text-textSecondary mb-1">Portfolio Value</div>
          <div className="text-xl font-bold text-text">
            {formatCurrency(tradingData.portfolioValue)}
          </div>
        </div>
        <div className="bg-bg1 rounded-lg p-4 text-center">
          <div className="text-sm text-textSecondary mb-1">Daily PnL</div>
          <div className={cn(
            "text-xl font-bold",
            tradingData.dailyPnL.startsWith('+') ? 'text-green-400' : 'text-red-400'
          )}>
            {formatCurrency(tradingData.dailyPnL)}
          </div>
        </div>
        <div className="bg-bg1 rounded-lg p-4 text-center">
          <div className="text-sm text-textSecondary mb-1">Open Positions</div>
          <div className="text-xl font-bold text-text">
            {tradingData.currentPositions.length}
          </div>
        </div>
        <div className="bg-bg1 rounded-lg p-4 text-center">
          <div className="text-sm text-textSecondary mb-1">Open Orders</div>
          <div className="text-xl font-bold text-text">
            {tradingData.openOrders.length}
          </div>
        </div>
      </div>

      {/* Current Positions */}
      {tradingData.currentPositions.length > 0 && (
        <div className="mb-6">
          <h4 className="text-md font-semibold text-text mb-3">Current Positions</h4>
          <div className="space-y-3">
            {tradingData.currentPositions.map((position: any, index: number) => (
              <div key={index} className="bg-bg1 rounded-lg p-3 border border-border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-3 h-3 rounded-full",
                      position.side === 'long' ? 'bg-green-400' : 'bg-red-400'
                    )} />
                    <div>
                      <div className="font-medium text-text">{position.market}</div>
                      <div className="text-sm text-textSecondary capitalize">
                        {position.side} • {position.size}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={cn(
                      "font-medium",
                      position.pnl.startsWith('+') ? 'text-green-400' : 'text-red-400'
                    )}>
                      {formatCurrency(position.pnl)}
                    </div>
                    <div className="text-sm text-textSecondary">
                      @ {formatCurrency(position.entryPrice)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Market Data */}
      {Object.keys(marketData).length > 0 && (
        <div className="mb-6">
          <h4 className="text-md font-semibold text-text mb-3">Favorite Markets</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {favoriteMarkets.map((market) => {
              const data = marketData[market];
              if (!data) return null;

              return (
                <div key={market} className="bg-bg1 rounded-lg p-3 border border-border">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-text">{market}</div>
                      <div className="text-sm text-textSecondary">
                        Vol: {formatCurrency(data.volume24h)}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-text">
                        {formatCurrency(data.price)}
                      </div>
                      <div className={cn(
                        "text-sm font-medium flex items-center gap-1",
                        getChangeColor(data.change24h)
                      )}>
                        {data.change24h.startsWith('+') ? (
                          <TrendingUp className="w-3 h-3" />
                        ) : (
                          <TrendingDown className="w-3 h-3" />
                        )}
                        {formatPercentage(data.change24h)}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Recent Trades */}
      {tradingData.recentTrades.length > 0 && (
        <div>
          <h4 className="text-md font-semibold text-text mb-3">Recent Trades</h4>
          <div className="space-y-2">
            {tradingData.recentTrades.slice(0, 5).map((trade: any, index: number) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className={cn(
                    "w-2 h-2 rounded-full",
                    trade.side === 'long' ? 'bg-green-400' : 'bg-red-400'
                  )} />
                  <span className="text-text">{trade.market}</span>
                  <span className="text-textSecondary text-xs">
                    {new Date(trade.timestamp).toLocaleTimeString()}
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-text">{trade.size}</div>
                  <div className={cn(
                    "text-xs",
                    trade.pnl.startsWith('+') ? 'text-green-400' : 'text-red-400'
                  )}>
                    {formatCurrency(trade.pnl)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Real-time Status Indicator */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center gap-2 text-xs text-textSecondary">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span>Live data • Updates every 30s</span>
        </div>
      </div>
    </div>
  );
}
