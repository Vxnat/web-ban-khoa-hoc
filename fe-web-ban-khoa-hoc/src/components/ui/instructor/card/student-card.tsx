import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "../../progress";

export default function StudentCard({ student }: { student: Student }) {
  return (
    <Card>
      <CardContent className="p-4 space-y-2">
        <div className="font-medium text-base">{student.name}</div>
        <div>
          <div className="text-sm font-medium mt-2">Tiến độ học:</div>
          <Progress
            value={student.completed_percent ?? 0}
            className="h-2 mt-1"
          />
          <div className="text-xs text-right mt-1">
            {student.completed_percent ?? 0}%
          </div>
        </div>
        <div>
          <div className="text-sm font-medium mt-2">Đánh giá:</div>
          {student.rating ? (
            <div className="text-sm">⭐ {student.rating} / 5</div>
          ) : (
            <div className="text-sm italic text-muted-foreground">Chưa có</div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
