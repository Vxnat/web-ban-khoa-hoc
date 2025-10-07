"use client";

import { useState } from "react";
import ReactDatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format } from "date-fns";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Calendar, X } from "lucide-react"; // Thêm icon nếu cần

type Props = {
  value: Date | null;
  onChange: (date: Date | null) => void;
  placeholder?: string;
};

export function DatePickerInput({ value, onChange, placeholder }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="w-full justify-start text-left font-normal"
        >
          <span className="mr-2">
            <Calendar size={16} />
          </span>
          {value ? (
            format(value, "dd/MM/yyyy")
          ) : (
            <span>{placeholder ? placeholder : "Chọn ngày"}</span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-2 space-y-2" align="start">
        <ReactDatePicker
          selected={value}
          onChange={(date) => {
            onChange(date);
            setOpen(false);
          }}
          inline
        />
        {value && (
          <Button
            variant="destructive"
            className="text-sm w-full flex items-center justify-center h-8"
            onClick={() => {
              onChange(null);
              setOpen(false);
            }}
          >
            <X className="h-2 w-2" />
          </Button>
        )}
      </PopoverContent>
    </Popover>
  );
}
