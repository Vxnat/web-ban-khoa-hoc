import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function NotificationCard({ n }: { n: any }) {
  return (
    <Card>
      <CardHeader className={`space-y-1 ${n.is_important && "text-red-400"}`}>
        <CardTitle className="flex items-center justify-between text-base">
          <span>{n.title}</span>
          {!n.is_read && (
            <span className="w-2 h-2 rounded-full bg-blue-400"></span>
          )}
        </CardTitle>
        <div className="text-xs text-muted-foreground">
          {new Date(n.created_at).toLocaleDateString("vi-VN")}
        </div>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        {n.content}
      </CardContent>
    </Card>
  );
}
