import { Loader2 } from "lucide-react";

export default function Spinner({ center }: { center?: boolean }) {
  return center ? (
    <div className="flex items-center justify-center h-full w-full">
      <Loader2 className="animate-spin text-teal-500" />
    </div>
  ) : (
    <Loader2 className="animate-spin" />
  );
}
