"use client";

import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SimulatorShell } from "./simulator-shell";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export function AgencySimulator() {
  const [retainer, setRetainer] = useState(3000);
  const [clients, setClients] = useState(3);
  const [deliveryHours, setDeliveryHours] = useState(20);
  const [nonBillableHours, setNonBillableHours] = useState(10);
  const [opex, setOpex] = useState(500);

  const { effectiveRate, netProfit, capacity, chartData } = useMemo(() => {
    const nonBillableMonthly = nonBillableHours * 4.33;
    const totalHours = deliveryHours * clients + nonBillableMonthly;
    const grossRevenue = retainer * clients;
    const net = grossRevenue - opex;
    const rate = totalHours > 0 ? net / totalHours : 0;
    const cap = Math.floor((160 - nonBillableMonthly) / deliveryHours);

    const data = Array.from({ length: 12 }, (_, i) => ({
      month: i + 1,
      Billable: deliveryHours * clients,
      "Non-billable": nonBillableMonthly,
      Capacity: Math.max(0, 160 - deliveryHours * clients - nonBillableMonthly),
    }));

    return {
      effectiveRate: rate,
      netProfit: net,
      capacity: cap,
      chartData: data,
    };
  }, [retainer, clients, deliveryHours, nonBillableHours, opex]);

  const inputPanel = (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-4">
          <h4 className="font-medium">Inputs</h4>
          <div className="mt-4 space-y-4">
            <div>
              <label className="text-sm text-slate-600">Retainer ($/mo)</label>
              <Input
                type="number"
                value={retainer}
                onChange={(e) => setRetainer(Number(e.target.value) || 0)}
              />
            </div>
            <div>
              <label className="text-sm text-slate-600">Clients</label>
              <Input
                type="number"
                value={clients}
                onChange={(e) => setClients(Number(e.target.value) || 0)}
              />
            </div>
            <div>
              <label className="text-sm text-slate-600">Delivery hrs/client/mo</label>
              <Input
                type="number"
                value={deliveryHours}
                onChange={(e) => setDeliveryHours(Number(e.target.value) || 0)}
              />
            </div>
            <div>
              <label className="text-sm text-slate-600">Non-billable hrs/week</label>
              <Input
                type="number"
                value={nonBillableHours}
                onChange={(e) => setNonBillableHours(Number(e.target.value) || 0)}
              />
            </div>
            <div>
              <label className="text-sm text-slate-600">Operating expenses ($/mo)</label>
              <Input
                type="number"
                value={opex}
                onChange={(e) => setOpex(Number(e.target.value) || 0)}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const kpiCards = (
    <div className="grid gap-4 sm:grid-cols-4">
      <Card>
        <CardContent className="p-4">
          <p className="text-sm text-slate-500">Effective Hourly Rate</p>
          <p className="text-xl font-bold">${Math.round(effectiveRate)}</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <p className="text-sm text-slate-500">Monthly Net Profit</p>
          <p className="text-xl font-bold">${Math.round(netProfit).toLocaleString()}</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <p className="text-sm text-slate-500">Client Capacity</p>
          <p className="text-xl font-bold">{capacity}</p>
        </CardContent>
      </Card>
    </div>
  );

  const chartTabs = [
    {
      id: "time",
      label: "Time Allocation",
      content: (
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} stackOffset="sign">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="Billable" stackId="a" fill="#4f46e5" radius={[0, 0, 0, 0]} />
              <Bar dataKey="Non-billable" stackId="a" fill="#94a3b8" radius={[0, 0, 0, 0]} />
              <Bar dataKey="Capacity" stackId="a" fill="#e2e8f0" radius={[0, 0, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ),
    },
  ];

  return (
    <SimulatorShell
      vertical="agency"
      inputPanel={inputPanel}
      kpiCards={kpiCards}
      chartTabs={chartTabs}
    />
  );
}
