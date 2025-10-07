"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { DatePickerInput } from "@/components/ui/date/DatePickerInput";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCurrency, formatDateTime } from "@/utils/FormData";
import { MyRevenue } from "@/type/payment";
import CountUp from "react-countup";
import Pagination from "@/components/ui/pagination";
import PaymentStatus from "@/constants/payment-status";
import getPaymentStatusColor from "@/utils/PaymentStatusColor";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import useInstructorRevenuePage from "@/hooks/revenue/useInstructorRevenuePage";
import RevenueCard from "@/components/ui/instructor/card/revenue-card";
import SkeletonTotalRevenueCard from "@/components/ui/skeleton/instructor/skeleton-total-revenue-card";
import SkeletonBarChart from "@/components/ui/skeleton/instructor/skeleton-bar-chart";
import SkeletonTable from "@/components/ui/skeleton/instructor/skeleton-table";
import SkeletonRevenueCard from "@/components/ui/skeleton/instructor/skeleton-revenue-card";
export default function RevenuePage() {
  const {
    revenues,
    isLoadingRevenues,
    revenuesByCourse,
    isLoadingRevenuesByCourse,
    totalRevenues,
    isLoadingTotalRevenues,
    page,
    handlePageChange,
    filters,
    handleFiltersChange,
  } = useInstructorRevenuePage();
  return (
    <div className="p-4 space-y-6">
      <h1 className="text-xl font-semibold">💰 Thống kê Doanh thu</h1>

      <div className="flex flex-col gap-4">
        {isLoadingTotalRevenues ? (
          <SkeletonTotalRevenueCard />
        ) : (
          <Card className="w-full md:max-w-xs">
            <CardContent className="p-4 space-y-2">
              <div className="text-sm text-muted-foreground">
                Tổng thu nhập:
              </div>
              <CountUp
                className="text-2xl font-bold text-green-600"
                end={totalRevenues?.data.total_revenues ?? 0}
                duration={1.2}
                preserveValue
                formattingFn={(val) => formatCurrency(val)}
              />
            </CardContent>
          </Card>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center gap-2 max-w-[200px] sm:max-w-[200px]">
          <DatePickerInput
            value={filters.startDate}
            onChange={(date: Date | null) =>
              handleFiltersChange("startDate", date)
            }
            placeholder="Ngày bắt đầu"
          />
          <span className="text-muted-foreground text-center sm:text-left">
            →
          </span>
          <DatePickerInput
            value={filters.endDate}
            onChange={(date: Date | null) =>
              handleFiltersChange("endDate", date)
            }
            placeholder="Ngày kết thúc"
          />
        </div>
      </div>

      <Tabs defaultValue="course" className="mt-4">
        <TabsList>
          <TabsTrigger value="course">Theo khóa học</TabsTrigger>
        </TabsList>

        <TabsContent value="course">
          {isLoadingRevenuesByCourse ? (
            <SkeletonBarChart />
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenuesByCourse?.data}>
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

                <Bar dataKey="total_revenues" name="Doanh thu" fill="#22c55e" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </TabsContent>
      </Tabs>

      <div className="space-y-4 mt-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <h2 className="font-semibold text-lg">Chi tiết thanh toán</h2>
          <div className="flex flex-col md:flex-row items-center gap-2">
            <Input
              type="search"
              placeholder="Tìm kiếm theo mã giao dịch"
              className="w-full md:w-62"
              value={filters.keyword}
              onChange={(e) => handleFiltersChange("keyword", e.target.value)}
            />
            <Select
              value={filters.status}
              onValueChange={(val) => {
                handleFiltersChange("status", val);
                handlePageChange(1);
              }}
            >
              <SelectTrigger className="md:w-48 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả</SelectItem>
                {PaymentStatus.map((p: any) => (
                  <SelectItem key={p.value} value={p.value}>
                    {p.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select
              value={filters.time}
              onValueChange={(val) => {
                handleFiltersChange("time", val);
                handlePageChange(1);
              }}
            >
              <SelectTrigger className="md:w-48 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Giao dịch mới nhất</SelectItem>
                <SelectItem value="oldest">Giao dịch cũ nhất</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Danh sách thanh toán</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoadingRevenues ? (
              <span>
                <SkeletonTable />
                <SkeletonRevenueCard />
              </span>
            ) : (
              <>
                {/* desktop: table */}
                <div className="hidden md:block overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>Mã giao dịch</TableHead>
                        <TableHead>Học viên</TableHead>
                        <TableHead>Khóa học</TableHead>
                        <TableHead>Trạng thái</TableHead>
                        <TableHead>Số tiền</TableHead>
                        <TableHead>Thanh toán</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {revenues?.data.map((p: MyRevenue) => (
                        <TableRow key={p.id}>
                          <TableCell>{p.id}</TableCell>
                          <TableCell>{p.transaction_id}</TableCell>
                          <TableCell>{p.student_name}</TableCell>
                          <TableCell>{p.course_title}</TableCell>
                          <TableCell>
                            <span
                              className={`${getPaymentStatusColor(
                                p.status
                              )} w-fit p-1.5 rounded-xl text-white`}
                            >
                              {
                                PaymentStatus.find((s) => s.value === p.status)
                                  ?.label
                              }
                            </span>
                          </TableCell>
                          <TableCell>
                            {formatCurrency(p.total_revenues)}
                          </TableCell>
                          <TableCell>{formatDateTime(p.paid_at)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* mobile: card list */}
                <div className="block md:hidden space-y-3">
                  {revenues?.data.map((p: MyRevenue) => (
                    <RevenueCard key={p.id} p={p} />
                  ))}
                </div>
              </>
            )}
          </CardContent>

          <Pagination
            currentPage={page}
            totalPages={revenues?.totalPages || 1}
            onClick={handlePageChange}
          />
        </Card>
      </div>
    </div>
  );
}
