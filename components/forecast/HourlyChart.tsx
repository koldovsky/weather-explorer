"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Point = {
  iso: string;
  hour: string;
  temp: number;
};

type Props = {
  points: Point[];
};

export function HourlyChart({ points }: Props) {
  return (
    <div className="h-[220px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={points}
          margin={{ top: 16, right: 8, bottom: 8, left: 8 }}
        >
          <defs>
            <linearGradient id="hourly-temp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#828fff" stopOpacity={0.55} />
              <stop offset="100%" stopColor="#5e6ad2" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#23252a" vertical={false} />
          <XAxis
            dataKey="hour"
            stroke="#62666d"
            fontSize={11}
            tickLine={false}
            axisLine={false}
            interval={3}
          />
          <YAxis
            stroke="#62666d"
            fontSize={11}
            tickLine={false}
            axisLine={false}
            width={28}
            tickFormatter={(value: number) => `${Math.round(value)}°`}
          />
          <Tooltip
            contentStyle={{
              background: "#141516",
              border: "1px solid #23252a",
              borderRadius: 8,
              color: "#f7f8f8",
              fontSize: 12,
            }}
            formatter={(value) => [
              `${Math.round(Number(value))}°C`,
              "Температура",
            ]}
            labelFormatter={(label) => String(label ?? "")}
          />
          <Area
            type="monotone"
            dataKey="temp"
            stroke="#828fff"
            strokeWidth={2}
            fill="url(#hourly-temp)"
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
