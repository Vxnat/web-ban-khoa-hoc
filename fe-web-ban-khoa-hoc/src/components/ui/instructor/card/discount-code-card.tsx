import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "../../button";
import { formatCurrency, formatElapsedDay } from "@/utils/FormData";
import { Label } from "../../label";
import { DiscountCode } from "@/type/discount-code";
export const DiscountCodeCard = ({
  dc,
  toggleStatus,
  deleteCode,
  openCodeForm,
}: {
  dc: DiscountCode;
  toggleStatus: (id: number, is_active: boolean) => void;
  deleteCode: (id: number) => void;
  openCodeForm: (code: any) => void;
}) => {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">{dc.code}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <div>Giảm: {formatCurrency(dc.value)}</div>
        <div>Lượt dùng: {dc.max_usage || "Không giới hạn"}</div>
        <div>
          Hết hạn:{" "}
          <span className="mr-2">
            {dc.expired_at
              ? `( ${formatElapsedDay(dc.expired_at)} )`
              : "Không giới hạn"}
          </span>
        </div>
        <div className="flex items-center gap-2 pt-2">
          <Switch
            id="active"
            checked={dc.is_active}
            onCheckedChange={() => toggleStatus(dc.id, !dc.is_active)}
            className="cursor-pointer"
          />
          <Label htmlFor="active" className="cursor-pointer">
            {dc.is_active ? "Đang kích hoạt" : "Đã tắt"}
          </Label>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="mt-1"
          onClick={() => openCodeForm(dc)}
        >
          ✏️ Chỉnh sửa
        </Button>
        <Button
          variant="destructive"
          size="sm"
          className="mt-2 ml-2"
          onClick={() => deleteCode(dc.id)}
        >
          🗑️ Xóa mã
        </Button>
      </CardContent>
    </Card>
  );
};
