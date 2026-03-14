"use client";

import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SimulatorShell } from "./simulator-shell";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export function EcommerceSimulator() {
  const [costPrice, setCostPrice] = useState(15);
  const [sellPrice, setSellPrice] = useState(50);
  const [dailyAdBudget, setDailyAdBudget] = useState(100);
  const [targetRoas, setTargetRoas] = useState(2.5);
  const [platformFeePct, setPlatformFeePct] = useState(3);
  const [refundRate, setRefundRate] = useState(5);
  const [holdDays, setHoldDays] = useState(14);
  const [startingCapital, setStartingCapital] = useState(2000);

  const { netMargin, breakEvenRoas, cashflowGap, dailyNet, cashData, roasData } =
    useMemo(() => {
      const grossMargin = sellPrice > 0 ? (sellPrice - costPrice) / sellPrice : 0;
      const dailyRevenue = dailyAdBudget * targetRoas * 1.1;
      const dailyFees = dailyRevenue * (platformFeePct / 100);
      const dailyRefunds = dailyRevenue * (refundRate / 100);
      const dailyNetProfit =
        dailyRevenue * grossMargin - dailyAdBudget - dailyFees - dailyRefunds;
      const beRoas =
        grossMargin > 0
          ? (dailyAdBudget + dailyFees) / (dailyAdBudget * grossMargin)
          : 999;
      const unitsPerDay = dailyRevenue / sellPrice;
      const gap =
        (dailyAdBudget + costPrice * unitsPerDay) * holdDays - startingCapital;
      const trueMargin =
        dailyRevenue > 0 ? (dailyNetProfit / dailyRevenue) * 100 : 0;

      const cashData = Array.from({ length: 60 }, (_, i) => ({
        day: i + 1,
        "Cash Balance": Math.round(
          startingCapital + dailyNetProfit * (i + 1) - Math.max(0, gap) * (i < 2 ? 1 : 0)
        ),
      }));

      const roasData = Array.from({ length: 41 }, (_, i) => {
        const r = 1 + i * 0.1;
        const rev = dailyAdBudget * r * 1.1;
        const fees = rev * (platformFeePct / 100);
        const ref = rev * (refundRate / 100);
        const np = rev * grossMargin - dailyAdBudget - fees - ref;
        return { ROAS: r.toFixed(1), "Net Profit": Math.round(np * 30) };
      });

      return {
        netMargin: trueMargin,
        breakEvenRoas: beRoas,
        cashflowGap: Math.max(0, gap),
        dailyNet: dailyNetProfit,
        cashData,
        roasData,
      };
    }, [
      costPrice,
      sellPrice,
      dailyAdBudget,
      targetRoas,
      platformFeePct,
      refundRate,
      holdDays,
      startingCapital,
    ]);

  const inputPanel = (
    <Card>
      <CardContent className="p-4">
        <h4 className="font-medium">Inputs</h4>
        <div className="mt-4 space-y-4">
          <div>
            <label className="text-sm text-slate-600">Cost Price ($)</label>
            <Input
              type="number"
              value={costPrice}
              onChange={(e) => setCostPrice(Number(e.target.value) || 0)}
            />
          </div>
          <div>
            <label className="text-sm text-slate-600">Sell Price ($)</label>
            <Input
              type="number"
              value={sellPrice}
              onChange={(e) => setSellPrice(Number(e.target.value) || 0)}
            />
          </div>
          <div>
            <label className="text-sm text-slate-600">Daily Ad Budget ($)</label>
            <Input
              type="number"
              value={dailyAdBudget}
              onChange={(e) => setDailyAdBudget(Number(e.target.value) || 0)}
            />
          </div>
          <div>
            <label className="text-sm text-slate-600">Target ROAS</label>
            <Input
              type="number"
              step={0.1}
              value={targetRoas}
              onChange={(e) => setTargetRoas(Number(e.target.value) || 0)}
            />
          </div>
          <div>
            <label className="text-sm text-slate-600">Platform Fee %</label>
            <Input
              type="number"
              value={platformFeePct}
              onChange={(e) => setPlatformFeePct(Number(e.target.value) || 0)}
            />
          </div>
          <div>
            <label className="text-sm text-slate-600">Refund Rate %</label>
            <Input
              type="number"
              value={refundRate}
              onChange={(e) => setRefundRate(Number(e.target.value) || 0)}
            />
          </div>
          <div>
            <label className="text-sm text-slate-600">Payout Hold Days</label>
            <Input
              type="number"
              value={holdDays}
              onChange={(e) => setHoldDays(Number(e.target.value) || 0)}
            />
          </div>
          <div>
            <label className="text-sm text-slate-600">Starting Capital ($)</label>
            <Input
              type="number"
              value={startingCapital}
              onChange={(e) => setStartingCapital(Number(e.target.value) || 0)}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const kpiCards = (
    <div className="grid gap-4 sm:grid-cols-4">
      <Card>
        <CardContent className="p-4">
          <p className="text-sm text-slate-500">True Net Margin</p>
          <p className="text-xl font-bold">{netMargin.toFixed(1)}%</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <p className="text-sm text-slate-500">Break-Even ROAS</p>
          <p className="text-xl font-bold">{breakEvenRoas.toFixed(1)}x</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <p className="text-sm text-slate-500">Peak Cashflow Gap</p>
          <p className="text-xl font-bold">${Math.round(cashflowGap).toLocaleString()}</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <p className="text-sm text-slate-500">Daily Net Profit</p>
          <p className="text-xl font-bold">${Math.round(dailyNet)}</p>
        </CardContent>
      </Card>
    </div>
  );

  const chartTabs = [
    {
      id: "cash",
      label: "Cash Gap Timeline",
      content: (
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={cashData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis tickFormatter={(v) => `$${v}`} />
              <Tooltip formatter={(v) => (v != null ? `$${Number(v).toLocaleString()}` : "")} />
              <Area type="monotone" dataKey="Cash Balance" stroke="#4f46e5" fill="#4f46e5/20" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      ),
    },
    {
      id: "roas",
      label: "ROAS Sensitivity",
      content: (
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={roasData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="ROAS" />
              <YAxis tickFormatter={(v) => `$${v}`} />
              <Tooltip />
              <Line type="monotone" dataKey="Net Profit" stroke="#4f46e5" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ),
    },
  ];

  return (
    <SimulatorShell
      vertical="ecommerce"
      inputPanel={inputPanel}
      kpiCards={kpiCards}
      chartTabs={chartTabs}
    />
  );
}
