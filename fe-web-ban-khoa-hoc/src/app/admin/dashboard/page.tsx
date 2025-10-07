"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Select,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectContent,
} from "@/components/ui/select";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import CountUp from "react-countup";
import { formatCurrency } from "@/utils/FormData";
import Roles from "@/constants/role";
import useAdminDashboard from "@/hooks/admin-dashboard/useAdminDashboard";
import SkeletonDashboardCard from "@/components/ui/skeleton/instructor/skeleton-dashboard-card";
import SkeletonLineChart from "@/components/ui/skeleton/instructor/skeleton-line-chart";
import SkeletonBarChart from "@/components/ui/skeleton/instructor/skeleton-bar-chart";
import SkeletonPieChart from "@/components/ui/skeleton/admin/skeleton-pie-chart";

export default function AdminDashboard() {
  const {
    filters,
    handleFilterChange,
    adminDashboard,
    isLoadingAdminDashboard,
    revenuesByYear,
    isLoadingRevenuesByYear,
    fullRevenuesByYear,
    registrationsByYear,
    isLoadingRegistrationsByYear,
    fullRegistrationsByYear,
    userRate,
    isLoadingUserRate,
    roleColors,
    GetIconByLabel,
  } = useAdminDashboard();

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-semibold">📊 Dashboard</h1>

      {/* THỐNG KÊ */}
      <div className="grid grid-cols-2 gap-4">
        {isLoadingAdminDashboard
          ? Array.from({ length: 2 }).map((_, i) => (
              <SkeletonDashboardCard key={i} />
            ))
          : adminDashboard?.data.map((s: any, i: number) => (
              <Card key={i} className="hover:shadow-blue-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {s.label}
                  </CardTitle>
                  <div className="bg-muted rounded-full p-2">
                    {GetIconByLabel(s.label)}
                  </div>
                </CardHeader>
                <CardContent className="text-2xl font-bold">
                  <CountUp end={s.value} duration={1.2} />
                </CardContent>
              </Card>
            ))}
      </div>

      {/* Charts */}
      <Tabs
        defaultValue="revenue"
        value={filters.tab}
        className="mt-6"
        onValueChange={(value) => handleFilterChange("tab", value)}
      >
        <div className="flex flex-col mb-4 gap-4">
          <span>
            <TabsList className="hidden md:block">
              <TabsTrigger value="revenue">Doanh thu</TabsTrigger>
              <TabsTrigger value="registration">Lượt đăng ký</TabsTrigger>
              <TabsTrigger value="user-role">Tỉ lệ người dùng</TabsTrigger>
            </TabsList>

            <Select
              value={filters.tab}
              onValueChange={(value) => handleFilterChange("tab", value)}
            >
              <SelectTrigger className="w-full md:hidden">
                <SelectValue placeholder="Trạng thái" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="revenue">Doanh thu</SelectItem>
                <SelectItem value="registration">Lượt đăng ký</SelectItem>
                <SelectItem value="user-role">Tỉ lệ người dùng</SelectItem>
              </SelectContent>
            </Select>
          </span>
          <Select
            value={filters.year.toString()}
            onValueChange={(val) => handleFilterChange("year", Number(val))}
          >
            <SelectTrigger
              className={`w-full md:w-40 ${
                filters.tab === "user-role" && "hidden"
              }`}
            >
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

        {/* DOANH THU THEO CÁC THÁNG */}
        <TabsContent value="revenue">
          <Card>
            <CardHeader>
              <CardTitle>Doanh thu theo tháng</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoadingRevenuesByYear ? (
                <SkeletonLineChart />
              ) : !revenuesByYear?.data.length ? (
                <p className="text-center text-muted-foreground text-sm">
                  Không có dữ liệu
                </p>
              ) : (
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={fullRevenuesByYear}
                      margin={{ top: 10, right: 20, bottom: 0, left: 0 }}
                    >
                      <XAxis
                        dataKey="month"
                        tickFormatter={(month) => `T${month}`}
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
                      <Legend verticalAlign="top" align="right" />
                      <Line
                        type="monotone"
                        dataKey="total_revenues"
                        name="Doanh thu"
                        stroke="#6366f1"
                        strokeWidth={2}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* SỐ LƯỢNG NGƯỜI ĐĂNG KÝ KHÓA HỌC THEO CÁC THÁNG */}
        <TabsContent value="registration">
          <Card>
            <CardHeader>
              <CardTitle>Lượt đăng ký theo tháng</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoadingRegistrationsByYear ? (
                <SkeletonBarChart />
              ) : !registrationsByYear?.data.length ? (
                <p className="text-center text-muted-foreground text-sm">
                  Không có dữ liệu
                </p>
              ) : (
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={fullRegistrationsByYear}
                      margin={{ top: 10, right: 20, bottom: 0, left: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis
                        dataKey="month"
                        tickFormatter={(month) => `T${month}`}
                      />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar
                        dataKey="total_registrations"
                        name="Lượt đăng ký"
                        fill="#10b981"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* TỶ LỆ VAI TRÒ NGƯỜI DÙNG */}
        <TabsContent value="user-role">
          <Card>
            <CardHeader>
              <CardTitle>Tỉ lệ vai trò người dùng</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoadingUserRate ? (
                <SkeletonPieChart />
              ) : !userRate?.data.length ? (
                <p className="text-center text--muted-foreground text-sm">
                  Không có dữ liệu
                </p>
              ) : (
                <div className="h-72 flex flex-col md:flex-row md:items-center md:justify-center gap-6">
                  <div className="h-72 w-full md:w-1/2">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={userRate?.data.map((item: any) => ({
                            role:
                              Roles.find((r) => r.value === item.role)?.label ||
                              "",
                            value: Number(item.total_users) || 0,
                          }))}
                          dataKey="value"
                          nameKey="role"
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          label
                        >
                          {userRate?.data.map((_, i: number) => (
                            <Cell
                              key={`cell-${i}`}
                              fill={roleColors[i % roleColors.length]}
                            />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <ul className="text-sm space-y-2">
                    {userRate?.data.map((item: any, i: number) => (
                      <li key={i} className="flex items-center gap-2">
                        <span
                          className="w-3 h-3 rounded-full"
                          style={{
                            backgroundColor: roleColors[i % roleColors.length],
                          }}
                        ></span>
                        {
                          Roles.filter((r) => r.value !== "all").find(
                            (r) => r.value === item.role
                          )?.label
                        }{" "}
                        ({item.total_users})
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
