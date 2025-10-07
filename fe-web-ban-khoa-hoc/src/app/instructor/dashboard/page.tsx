"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from "recharts";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import CountUp from "react-countup";
import { formatCurrency } from "@/utils/FormData";
import useInstructorDashboard from "@/hooks/instructor-dashboard/useInstructorDashboard";
import SkeletonDashboardCard from "@/components/ui/skeleton/instructor/skeleton-dashboard-card";
import SkeletonLineChart from "@/components/ui/skeleton/instructor/skeleton-line-chart";

export default function InstructorDashboard() {
  const {
    year,
    setYear,
    instructorDashboard,
    isLoadingInstructorDashboard,
    GetIconByLabel,
    isLoadingRevenuesByYear,
    fullRevenuesByYear,
  } = useInstructorDashboard();

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-semibold">📊 Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {isLoadingInstructorDashboard
          ? Array.from({ length: 4 }).map((_, i) => (
              <SkeletonDashboardCard key={i} />
            ))
          : instructorDashboard?.data.map((item: any, i: number) => (
              <Card key={i} className="rounded-2xl shadow-md">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {item.label}
                  </CardTitle>
                  <div className="bg-muted rounded-full p-2">
                    {GetIconByLabel(item.label)}
                  </div>
                </CardHeader>
                <CardContent>
                  <h2 className="text-2xl font-bold mt-1">
                    <CountUp
                      end={Number(item.value)}
                      duration={1.2}
                      formattingFn={(n) =>
                        item.label === "Doanh thu"
                          ? n.toLocaleString("vi-VN") + " ₫"
                          : n.toString()
                      }
                    />
                  </h2>
                </CardContent>
              </Card>
            ))}
      </div>

      <Card className="rounded-2xl shadow-md">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <h2 className="text-lg font-semibold mb-2">Thống kê doanh thu</h2>
            <Select
              value={year.toString()}
              onValueChange={(val) => setYear(Number(val))}
            >
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Array.from({
                  length:
                    new Date().getFullYear() - (new Date().getFullYear() - 5),
                }).map((_, i) => (
                  <SelectItem
                    key={i}
                    value={(new Date().getFullYear() - i).toString()}
                  >
                    {(new Date().getFullYear() - i).toString()}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {isLoadingRevenuesByYear ? (
            <SkeletonLineChart />
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={fullRevenuesByYear}>
                <defs>
                  <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366F1" stopOpacity={1} />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity={0.4} />
                  </linearGradient>

                  <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366F1" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <XAxis dataKey="month" tickFormatter={(m) => `T${m}`} />
                <YAxis tickFormatter={(v) => v / 1e6 + "tr"} />
                <Tooltip
                  formatter={(val: number) => `${formatCurrency(val)}`}
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    color: "#111827",
                    border: "1px solid #e5e7eb",
                    borderRadius: "0.5rem",
                  }}
                />
                <Legend verticalAlign="top" align="right" />

                <Line
                  type="monotone"
                  dataKey="total_revenues"
                  name="Doanh thu"
                  stroke="#6366f1"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                  animationDuration={1000}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
