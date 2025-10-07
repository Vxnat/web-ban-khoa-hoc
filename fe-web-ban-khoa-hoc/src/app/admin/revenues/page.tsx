"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import CountUp from "react-countup";
import { DatePickerInput } from "@/components/ui/date/DatePickerInput";
import { TopCourse, TopInstructor } from "@/type/payment";
import SkeletonTotalRevenueCard from "@/components/ui/skeleton/instructor/skeleton-total-revenue-card";
import { formatCurrency } from "@/utils/FormData";
import useAdminRevenuePage from "@/hooks/revenue/useAdminRevenuePage";
import SkeletonTop from "@/components/ui/skeleton/admin/skeleton-top";
import SkeletonBarChart from "@/components/ui/skeleton/instructor/skeleton-bar-chart";
import SkeletonPieChart from "@/components/ui/skeleton/admin/skeleton-pie-chart";

export default function RevenueDashboard() {
  const {
    filter,
    handleFilterChange,
    totalRevenues,
    isLoadingTotalRevenues,
    topInstructors,
    isLoadingTopInstructors,
    topCourses,
    isLoadingTopCourses,
    COLORS,
  } = useAdminRevenuePage();

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-xl font-semibold">💰 Thống kê & Doanh thu</h1>

      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4 w-full md:w-[200px]">
        <DatePickerInput
          value={filter.startDate}
          onChange={(date) => handleFilterChange("startDate", date)}
          placeholder="Ngày bắt đầu"
        />
        <DatePickerInput
          value={filter.endDate}
          onChange={(date) => handleFilterChange("endDate", date)}
          placeholder="Ngày kết thúc"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Tổng doanh thu</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-bold text-green-600">
            {isLoadingTotalRevenues ? (
              <SkeletonTotalRevenueCard />
            ) : (
              <CountUp
                end={totalRevenues?.data.total_revenues || 0}
                duration={1.2}
                formattingFn={(n: number) => formatCurrency(n)}
              />
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Top Giảng viên</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoadingTopInstructors ? (
              <SkeletonTop />
            ) : (
              topInstructors?.data
                .slice(0, 3)
                .map((item: TopInstructor, i: number) => (
                  <div key={i} className="text-sm py-1">
                    🧑 {item.name} -{" "}
                    <span className="font-semibold text-green-600">
                      <CountUp
                        end={Number(item.total_revenues)}
                        duration={1.2}
                        formattingFn={(n: number) => `${formatCurrency(n)}`}
                      />
                    </span>
                  </div>
                ))
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Top Khóa học</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoadingTopCourses ? (
              <SkeletonTop />
            ) : (
              topCourses?.data
                .slice(0, 3)
                .map((item: TopCourse, idx: number) => (
                  <div key={idx} className="text-sm py-1">
                    📘 {item.title} -{" "}
                    <span className="font-semibold text-green-600">
                      <CountUp
                        end={Number(item.total_revenues)}
                        duration={1.2}
                        formattingFn={(n: number) => `${formatCurrency(n)}`}
                      />
                    </span>
                  </div>
                ))
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
        <Card>
          <CardHeader>
            <CardTitle>Doanh thu theo khóa học</CardTitle>
          </CardHeader>
          <CardContent style={{ height: 300 }}>
            {isLoadingTopCourses ? (
              <SkeletonBarChart />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topCourses?.data}>
                  <XAxis
                    dataKey="title"
                    interval={0}
                    tickFormatter={(value) =>
                      value.length > 10 ? value.slice(0, 10) + "…" : value
                    }
                  />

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
                  <Bar
                    dataKey="total_revenues"
                    name="Doanh thu"
                    fill="#3af082"
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Phân bổ giảng viên</CardTitle>
          </CardHeader>
          <CardContent style={{ height: 300 }}>
            {isLoadingTopInstructors ? (
              <SkeletonPieChart />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={topInstructors?.data.map((i) => ({
                      ...i,
                      total_revenues: Number(i.total_revenues) || 0,
                    }))}
                    dataKey="total_revenues"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                    label={({ index }: any) =>
                      formatCurrency(
                        topInstructors?.data[index].total_revenues || 0
                      )
                    }
                  >
                    {topInstructors?.data &&
                      topInstructors?.data.map((_, i: number) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                  </Pie>
                  <Tooltip
                    formatter={(val: number) => `${formatCurrency(val)}`}
                    contentStyle={{
                      backgroundColor: "#fff",
                      color: "#111827",
                      border: "1px solid #e5e7eb",
                      borderRadius: "0.5rem",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
