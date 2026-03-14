"use client";

import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SimulatorShell } from "./simulator-shell";
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export function NewsletterSimulator() {
  const [currentSubs, setCurrentSubs] = useState(1000);
  const [monthlyGrowth, setMonthlyGrowth] = useState(200);
  const [churnRate, setChurnRate] = useState(2);
  const [sponsorshipCpm, setSponsorshipCpm] = useState(25);
  const [sponsorshipsPerMonth, setSponsorshipsPerMonth] = useState(2);
  const [productRevenue, setProductRevenue] = useState(500);
  const [opex, setOpex] = useState(100);

  const { ceiling, revenueAtCeiling, monthsToCeiling, netProfit, growthData, churnData } =
    useMemo(() => {
      const ceiling = churnRate > 0 ? monthlyGrowth / (churnRate / 100) : 999999;
      const monthsTo =
        churnRate > 0 && currentSubs > 0
          ? Math.ceil(
              Math.log((ceiling - currentSubs) / monthlyGrowth + 1) /
                Math.log(1 + monthlyGrowth / currentSubs)
            ) || 24
          : 24;
      const revAtCeiling =
        (ceiling / 1000) * sponsorshipCpm * sponsorshipsPerMonth + productRevenue;
      const net = revAtCeiling - opex;

      const subs: number[] = [];
      let s = currentSubs;
      for (let m = 0; m < 24; m++) {
        const churned = s * (churnRate / 100);
        s = Math.max(0, s + monthlyGrowth - churned);
        subs.push(s);
      }

      const growthData = subs.map((v, i) => ({
        month: i + 1,
        Subscribers: Math.round(v),
      }));

      const churnRates = [1, 2, 3, 5];
      const merged = growthData.map((d, i) => {
        const row: Record<string, number> = { month: d.month, Subscribers: d.Subscribers };
        churnRates.forEach((cr) => {
          let s = currentSubs;
          for (let m = 0; m <= i; m++) {
            const churned = s * (cr / 100);
            s = Math.max(0, s + monthlyGrowth - churned);
          }
          row[`${cr}% churn`] = Math.round(s);
        });
        return row;
      });

      return {
        ceiling,
        revenueAtCeiling: revAtCeiling,
        monthsToCeiling: monthsTo,
        netProfit: net,
        growthData,
        churnData: merged as { month: number; Subscribers: number; [key: string]: number }[],
      };
    }, [
      currentSubs,
      monthlyGrowth,
      churnRate,
      sponsorshipCpm,
      sponsorshipsPerMonth,
      productRevenue,
      opex,
    ]);

  const inputPanel = (
    <Card>
      <CardContent className="p-4">
        <h4 className="font-medium">Inputs</h4>
        <div className="mt-4 space-y-4">
          <div>
            <label className="text-sm text-slate-600">Current Subscribers</label>
            <Input
              type="number"
              value={currentSubs}
              onChange={(e) => setCurrentSubs(Number(e.target.value) || 0)}
            />
          </div>
          <div>
            <label className="text-sm text-slate-600">New Subs/month</label>
            <Input
              type="number"
              value={monthlyGrowth}
              onChange={(e) => setMonthlyGrowth(Number(e.target.value) || 0)}
            />
          </div>
          <div>
            <label className="text-sm text-slate-600">Churn Rate (%)</label>
            <Input
              type="number"
              value={churnRate}
              onChange={(e) => setChurnRate(Number(e.target.value) || 0)}
            />
          </div>
          <div>
            <label className="text-sm text-slate-600">Sponsorship CPM ($)</label>
            <Input
              type="number"
              value={sponsorshipCpm}
              onChange={(e) => setSponsorshipCpm(Number(e.target.value) || 0)}
            />
          </div>
          <div>
            <label className="text-sm text-slate-600">Sponsorships/month</label>
            <Input
              type="number"
              value={sponsorshipsPerMonth}
              onChange={(e) => setSponsorshipsPerMonth(Number(e.target.value) || 0)}
            />
          </div>
          <div>
            <label className="text-sm text-slate-600">Product Revenue ($/mo)</label>
            <Input
              type="number"
              value={productRevenue}
              onChange={(e) => setProductRevenue(Number(e.target.value) || 0)}
            />
          </div>
          <div>
            <label className="text-sm text-slate-600">Operating Cost ($/mo)</label>
            <Input
              type="number"
              value={opex}
              onChange={(e) => setOpex(Number(e.target.value) || 0)}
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
          <p className="text-sm text-slate-500">Subscriber Ceiling</p>
          <p className="text-xl font-bold">{Math.round(ceiling).toLocaleString()}</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <p className="text-sm text-slate-500">Revenue at Ceiling</p>
          <p className="text-xl font-bold">${Math.round(revenueAtCeiling).toLocaleString()}</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <p className="text-sm text-slate-500">Months to Ceiling</p>
          <p className="text-xl font-bold">{monthsToCeiling}</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <p className="text-sm text-slate-500">Monthly Net Profit</p>
          <p className="text-xl font-bold">${Math.round(netProfit).toLocaleString()}</p>
        </CardContent>
      </Card>
    </div>
  );

  const chartTabs = [
    {
      id: "growth",
      label: "Subscriber Growth",
      content: (
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={growthData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="Subscribers" stroke="#4f46e5" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ),
    },
    {
      id: "churn",
      label: "Churn Impact",
      content: (
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={churnData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="Subscribers" stroke="#4f46e5" strokeWidth={2} />
              <Line type="monotone" dataKey="1% churn" stroke="#94a3b8" strokeDasharray="4 4" />
              <Line type="monotone" dataKey="2% churn" stroke="#64748b" strokeDasharray="4 4" />
              <Line type="monotone" dataKey="3% churn" stroke="#475569" strokeDasharray="4 4" />
              <Line type="monotone" dataKey="5% churn" stroke="#334155" strokeDasharray="4 4" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ),
    },
  ];

  return (
    <SimulatorShell
      vertical="newsletter"
      inputPanel={inputPanel}
      kpiCards={kpiCards}
      chartTabs={chartTabs}
    />
  );
}
