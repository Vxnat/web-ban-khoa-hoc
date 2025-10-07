"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Toaster } from "sonner";
import Spinner from "@/components/ui/spinner";
import { formatCurrency } from "@/utils/FormData";
import CountUp from "react-countup";
import { WithdrawRequest } from "@/type/withdraw-request";
import Pagination from "@/components/ui/pagination";
import { useRouter } from "next/navigation";
import useWithdrawPage from "@/hooks/withdraw/useWithdrawPage";
import WithdrawCard from "@/components/ui/instructor/card/withdraw-card";
import SkeletonTotalRevenueCard from "@/components/ui/skeleton/instructor/skeleton-total-revenue-card";
import SkeletonTable from "@/components/ui/skeleton/instructor/skeleton-table";
import SkeletonWithdrawCard from "@/components/ui/skeleton/instructor/skeleton-wtihdraw-card";

export default function WithdrawPage() {
  const router = useRouter();
  const {
    page,
    handlePageChange,
    form,
    handleFormChange,
    errors,
    bankAccounts,
    isLoadingBankAccounts,
    totalBalances,
    isLoadingTotalBalances,
    myWithdrawRequests,
    isLoadingMyWithdrawRequests,
    handleCreateWithdrawRequest,
    isCreateWithdrawRequest,
  } = useWithdrawPage();

  return (
    <div className="max-w-4xl mx-auto mt-10 space-y-6">
      <Toaster position="top-right" />
      <Button
        className="relative right-0 top-0"
        onClick={() => router.push("/instructor/withdraw/bank-accounts")}
      >
        🏦 Thông tin ngân hàng
      </Button>
      {isLoadingTotalBalances ? (
        <SkeletonTotalRevenueCard />
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>🐷 Số dư hiện tại</CardTitle>
          </CardHeader>
          <CardContent>
            <CountUp
              className="text-2xl font-bold text-green-600"
              end={totalBalances?.data.total_balances || 0}
              duration={1.2}
              preserveValue
              formattingFn={(val: number) => formatCurrency(val)}
            />
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Yêu cầu rút tiền</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="amount">Số tiền</Label>
            <Input
              id="amount"
              value={form.amount}
              onChange={(e) =>
                handleFormChange("amount", Number(e.target.value))
              }
              placeholder="Nhập số tiền muốn rút"
            />
            {errors.amount && (
              <p className="text-red-500 text-sm">{errors.amount}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label>Phương thức</Label>
            {isLoadingBankAccounts ? (
              <Spinner />
            ) : !bankAccounts?.data.length ? (
              <span className="text-sm text-muted-foreground">
                Vui lòng thêm phương thức thanh toán
              </span>
            ) : (
              <Select
                value={form.bankAccountId.toString()}
                onValueChange={(val) =>
                  handleFormChange("bankAccountId", Number(val))
                }
              >
                <SelectTrigger className="md:w-fit w-full">
                  <SelectValue placeholder="Chọn phương thức" />
                </SelectTrigger>
                <SelectContent>
                  {bankAccounts.data.map((bankAccount) => (
                    <SelectItem
                      key={bankAccount.id}
                      value={bankAccount.id.toString()}
                    >
                      {bankAccount.bank_name} - {bankAccount.account_number}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            {(errors.bank_name ||
              errors.account_number ||
              errors.account_holder_name) && (
              <p className="text-red-500 text-sm">Phương thức ngân hàng lỗi</p>
            )}
          </div>

          <Button
            onClick={handleCreateWithdrawRequest}
            disabled={!bankAccounts?.data.length}
          >
            {isCreateWithdrawRequest && <Spinner />}
            Gửi yêu cầu
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Lịch sử rút tiền</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoadingMyWithdrawRequests ? (
            <span>
              <SkeletonTable /> <SkeletonWithdrawCard />
            </span>
          ) : !myWithdrawRequests?.data.length ? (
            <div className="text-center text-sm text-muted-foreground">
              Không có lịch sử rút tiền
            </div>
          ) : (
            <>
              {/* Table cho desktop */}
              <div className="hidden md:block overflow-x-auto">
                <Table className="min-w-[800px]">
                  <TableHeader>
                    <TableRow>
                      <TableHead>Ngày tạo</TableHead>
                      <TableHead>Số tiền</TableHead>
                      <TableHead>Trạng thái</TableHead>
                      <TableHead>Tên ngân hàng</TableHead>
                      <TableHead>Số tài khoản</TableHead>
                      <TableHead>Chủ tài khoản</TableHead>
                      <TableHead>Thông báo</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {myWithdrawRequests?.data.map((item: WithdrawRequest) => (
                      <TableRow key={item.id}>
                        <TableCell>{item.created_at}</TableCell>
                        <TableCell>{formatCurrency(item.amount)}</TableCell>
                        <TableCell>
                          {item.status === "pending" ? (
                            <span className="text-yellow-500">Đang xử lý</span>
                          ) : item.status === "rejected" ? (
                            <span className="text-red-600">Bị từ chối</span>
                          ) : (
                            <span className="text-green-600">Hoàn tất</span>
                          )}
                        </TableCell>
                        <TableCell>{item.bank_name}</TableCell>
                        <TableCell>{item.account_number}</TableCell>
                        <TableCell>{item.account_holder_name}</TableCell>
                        <TableCell>{item.note}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Card list cho mobile */}
              <div className="block md:hidden space-y-3">
                {myWithdrawRequests?.data.map((item: WithdrawRequest) => (
                  <WithdrawCard key={item.id} item={item} />
                ))}
              </div>

              <Pagination
                currentPage={page}
                totalPages={myWithdrawRequests?.totalPages || 1}
                onClick={handlePageChange}
              />
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
