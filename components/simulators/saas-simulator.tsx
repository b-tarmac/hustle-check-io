"use client";

import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { SimulatorShell } from "./simulator-shell";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export function SaaSSimulator() {
  const [arpu, setArpu] = useState(80);
  const [adSpend, setAdSpend] = useState(500);
  const [cac, setCac] = useState(80);
  const [organicSignups, setOrganicSignups] = useState(10);
  const [churnRate, setChurnRate] = useState(4);
  const [startingCapital, setStartingCapital] = useState(10000);

  const { cashBalance, mrr, activeUsers, paybackPeriod, ltvCacRatio, runway, magicNumber } =
    useMemo(() => {
      const paidSignups: number[] = [];
      const newUsers: number[] = [];
      const churnedUsers: number[] = [];
      const active: number[] = [];
      const mrrArr: number[] = [];
      const costs: number[] = [];
      const cash: number[] = [];

      let prevActive = 0;
      let prevCash = startingCapital;
      const cogsPerUser = 2;

      for (let m = 0; m < 24; m++) {
        const paid = adSpend > 0 && cac > 0 ? adSpend / cac : 0;
        newUsers.push(paid + organicSignups);
        churnedUsers.push(prevActive * (churnRate / 100));
        const a = Math.max(0, prevActive + newUsers[m] - churnedUsers[m]);
        active.push(a);
        prevActive = a;
        const rev = a * arpu * 1.02;
        mrrArr.push(rev);
        const cost = adSpend + a * cogsPerUser;
        costs.push(cost);
        prevCash = prevCash + rev - cost;
        cash.push(prevCash);
      }

      const grossMargin = 1 - 2 / arpu;
      const payback = cac > 0 && arpu * grossMargin > 0 ? cac / (arpu * grossMargin) : 999;
      const ltv = churnRate > 0 ? (arpu * grossMargin) / (churnRate / 100) : 0;
      const ltvCacRatio = cac > 0 ? ltv / cac : 0;
      const run = costs[0] > mrrArr[0] ? startingCapital / (costs[0] - mrrArr[0]) : 999;
      const magic =
        mrrArr.length >= 4 && adSpend > 0
          ? ((mrrArr[11] - mrrArr[8]) * 4) / (adSpend * 3)
          : 0;

      return {
        cashBalance: cash.map((c, i) => ({ month: i + 1, "Cash Balance": Math.round(c), Expenses: Math.round(costs[i]) })),
        mrr: mrrArr.map((v, i) => ({ month: i + 1, MRR: Math.round(v) })),
        activeUsers: active.map((v, i) => ({ month: i + 1, Users: Math.round(v) })),
        paybackPeriod: payback,
        ltvCacRatio,
        runway: run,
        magicNumber: magic,
      };
    }, [arpu, adSpend, cac, organicSignups, churnRate, startingCapital]);

  const inputPanel = (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-4">
          <h4 className="font-medium">Growth</h4>
          <div className="mt-4 space-y-4">
            <div>
              <label className="text-sm text-slate-600">ARPU ($/mo)</label>
              <Slider
                min={5}
                max={500}
                step={5}
                value={[arpu]}
                onValueChange={([v]) => setArpu(v ?? 80)}
              />
              <p className="text-sm font-medium">${arpu}</p>
            </div>
            <div>
              <label className="text-sm text-slate-600">Ad Spend ($/mo)</label>
              <Input
                type="number"
                value={adSpend}
                onChange={(e) => setAdSpend(Number(e.target.value) || 0)}
              />
            </div>
            <div>
              <label className="text-sm text-slate-600">CAC ($)</label>
              <Input
                type="number"
                value={cac}
                onChange={(e) => setCac(Number(e.target.value) || 0)}
              />
            </div>
            <div>
              <label className="text-sm text-slate-600">Organic Signups/mo</label>
              <Input
                type="number"
                value={organicSignups}
                onChange={(e) => setOrganicSignups(Number(e.target.value) || 0)}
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
      <Card>
        <CardContent className="p-4">
          <h4 className="font-medium">Retention</h4>
          <div className="mt-4">
            <label className="text-sm text-slate-600">Churn Rate (%)</label>
            <Slider
              min={0.5}
              max={15}
              step={0.5}
              value={[churnRate]}
              onValueChange={([v]) => setChurnRate(v ?? 4)}
            />
            <p className="text-sm font-medium">{churnRate}%</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const kpiCards = (
    <div className="grid gap-4 sm:grid-cols-4">
      <Card>
        <CardContent className="p-4">
          <p className="text-sm text-slate-500">Magic Number</p>
          <p className="text-xl font-bold">{magicNumber.toFixed(2)}</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <p className="text-sm text-slate-500">Payback Period</p>
          <p className="text-xl font-bold">{paybackPeriod.toFixed(1)} mo</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <p className="text-sm text-slate-500">LTV:CAC</p>
          <p className="text-xl font-bold">{ltvCacRatio.toFixed(1)}</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <p className="text-sm text-slate-500">Runway</p>
          <p className="text-xl font-bold">{runway === 999 ? "∞" : `${runway.toFixed(0)} mo`}</p>
        </CardContent>
      </Card>
    </div>
  );

  const chartTabs = [
    {
      id: "cashflow",
      label: "Cashflow Reality",
      content: (
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={cashBalance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(v) => `$${v}`} />
              <Tooltip formatter={(v) => (v != null ? `$${Number(v).toLocaleString()}` : "")} />
              <Area type="monotone" dataKey="Cash Balance" stroke="#4f46e5" fill="#4f46e5/20" />
              <Area type="monotone" dataKey="Expenses" stroke="#e11d48" fill="transparent" strokeDasharray="4 4" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      ),
    },
    {
      id: "revenue",
      label: "Revenue Composition",
      content: (
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mrr}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(v) => `$${v}`} />
              <Tooltip />
              <Area type="monotone" dataKey="MRR" stroke="#4f46e5" fill="#4f46e5/20" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      ),
    },
    {
      id: "users",
      label: "User Growth",
      content: (
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={activeUsers}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="Users" fill="#4f46e5" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ),
    },
  ];

  return (
    <SimulatorShell
      vertical="saas"
      inputPanel={inputPanel}
      kpiCards={kpiCards}
      chartTabs={chartTabs}
    />
  );
}
