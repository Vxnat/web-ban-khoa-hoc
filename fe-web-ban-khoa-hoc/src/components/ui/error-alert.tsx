import { AlertCircleIcon } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "./alert";

export default function ErrorAlert({ message }: { message: string }) {
  return (
    <div className="p-4 rounded-md">
      <Alert variant="destructive">
        <AlertCircleIcon />
        <AlertTitle>Lỗi</AlertTitle>
        <AlertDescription>
          <p>{message}</p>
        </AlertDescription>
      </Alert>
    </div>
  );
}
