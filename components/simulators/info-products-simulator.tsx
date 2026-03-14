"use client";

import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SimulatorShell } from "./simulator-shell";
import {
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

export function InfoProductsSimulator() {
  const [cpl, setCpl] = useState(8);
  const [adBudget, setAdBudget] = useState(2000);
  const [showUpRate, setShowUpRate] = useState(35);
  const [conversionRate, setConversionRate] = useState(15);
  const [aov, setAov] = useState(297);
  const [refundRate, setRefundRate] = useState(12);
  const [organicLeads, setOrganicLeads] = useState(0);

  const { netProfit, costPerAttendee, breakEvenConv, revenuePerLead, funnelData, budgetData } =
    useMemo(() => {
      const paidLeads = adBudget > 0 && cpl > 0 ? adBudget / cpl : 0;
      const totalLeads = paidLeads + organicLeads;
      const attendees = totalLeads * (showUpRate / 100);
      const buyers = attendees * (conversionRate / 100);
      const gross = buyers * aov;
      const refunds = gross * (refundRate / 100);
      const net = gross - refunds - adBudget;
      const cpa = attendees > 0 ? adBudget / attendees : 0;
      const rpl = totalLeads > 0 ? net / totalLeads : 0;
      const beConv =
        attendees > 0 && aov > 0 ? (adBudget / (attendees * aov)) * 100 : 0;

      const funnelData = [
        { month: 1, stage: "Leads", value: Math.round(totalLeads) },
        { month: 2, stage: "Show-ups", value: Math.round(attendees) },
        { month: 3, stage: "Buyers", value: Math.round(buyers) },
        { month: 4, stage: "Net", value: Math.round(net) },
      ];

      const budgetData = Array.from({ length: 40 }, (_, i) => {
        const b = 500 + i * 500;
        const pl = b > 0 && cpl > 0 ? b / cpl : 0;
        const tl = pl + organicLeads;
        const att = tl * (showUpRate / 100);
        const buy = att * (conversionRate / 100);
        const gr = buy * aov;
        const ref = gr * (refundRate / 100);
        const n = gr - ref - b;
        return { Budget: b, "Net Profit": Math.round(n) };
      });

      return {
        netProfit: net,
        costPerAttendee: cpa,
        breakEvenConv: beConv,
        revenuePerLead: rpl,
        funnelData,
        budgetData,
      };
    }, [cpl, adBudget, showUpRate, conversionRate, aov, refundRate, organicLeads]);

  const inputPanel = (
    <Card>
      <CardContent className="p-4">
        <h4 className="font-medium">Inputs</h4>
        <div className="mt-4 space-y-4">
          <div>
            <label className="text-sm text-slate-600">Cost Per Lead ($)</label>
            <Input type="number" value={cpl} onChange={(e) => setCpl(Number(e.target.value) || 0)} />
          </div>
          <div>
            <label className="text-sm text-slate-600">Ad Budget ($/mo)</label>
            <Input type="number" value={adBudget} onChange={(e) => setAdBudget(Number(e.target.value) || 0)} />
          </div>
          <div>
            <label className="text-sm text-slate-600">Show-up Rate (%)</label>
            <Input type="number" value={showUpRate} onChange={(e) => setShowUpRate(Number(e.target.value) || 0)} />
          </div>
          <div>
            <label className="text-sm text-slate-600">Conversion Rate (%)</label>
            <Input type="number" value={conversionRate} onChange={(e) => setConversionRate(Number(e.target.value) || 0)} />
          </div>
          <div>
            <label className="text-sm text-slate-600">AOV ($)</label>
            <Input type="number" value={aov} onChange={(e) => setAov(Number(e.target.value) || 0)} />
          </div>
          <div>
            <label className="text-sm text-slate-600">Refund Rate (%)</label>
            <Input type="number" value={refundRate} onChange={(e) => setRefundRate(Number(e.target.value) || 0)} />
          </div>
          <div>
            <label className="text-sm text-slate-600">Organic Leads/mo</label>
            <Input type="number" value={organicLeads} onChange={(e) => setOrganicLeads(Number(e.target.value) || 0)} />
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const kpiCards = (
    <div className="grid gap-4 sm:grid-cols-4">
      <Card>
        <CardContent className="p-4">
          <p className="text-sm text-slate-500">Net Profit per Launch</p>
          <p className="text-xl font-bold">${Math.round(netProfit).toLocaleString()}</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <p className="text-sm text-slate-500">Cost per Attendee</p>
          <p className="text-xl font-bold">${Math.round(costPerAttendee)}</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <p className="text-sm text-slate-500">Break-Even Conversion</p>
          <p className="text-xl font-bold">{breakEvenConv.toFixed(1)}%</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <p className="text-sm text-slate-500">Revenue per Lead</p>
          <p className="text-xl font-bold">${Math.round(revenuePerLead)}</p>
        </CardContent>
      </Card>
    </div>
  );

  const chartTabs = [
    {
      id: "funnel",
      label: "Funnel",
      content: (
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={funnelData} margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="stage" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#4f46e5" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ),
    },
    {
      id: "budget",
      label: "Budget Scaling",
      content: (
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={budgetData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="Budget" tickFormatter={(v) => `$${v}`} />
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
      vertical="info-products"
      inputPanel={inputPanel}
      kpiCards={kpiCards}
      chartTabs={chartTabs}
    />
  );
}
