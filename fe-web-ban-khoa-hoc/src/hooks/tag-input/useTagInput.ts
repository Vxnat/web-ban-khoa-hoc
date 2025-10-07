import { useState, useRef } from "react";
import { arrayMove } from "@dnd-kit/sortable";

interface TagInputProps {
  value: string[];
  onChange: (tags: string[]) => void;
  maxTagLength?: number;
}

export const useTagInput = ({
  value,
  onChange,
  maxTagLength = 30,
}: TagInputProps) => {
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleAdd = (tag: string) => {
    const trimmed = tag.trim();
    if (!trimmed || value.includes(trimmed) || trimmed.length > maxTagLength)
      return;
    onChange([...value, trimmed]);
    setInput("");
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && input.trim()) {
      e.preventDefault();
      handleAdd(input);
    }
  };

  const handleRemove = (index: number) => {
    const newTags = [...value];
    newTags.splice(index, 1);
    onChange(newTags);
    inputRef.current?.focus();
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      const oldIndex = value.indexOf(active.id);
      const newIndex = value.indexOf(over.id);
      onChange(arrayMove(value, oldIndex, newIndex));
    }
  };

  return {
    input,
    setInput,
    inputRef,
    handleAdd,
    handleKeyDown,
    handleRemove,
    handleDragEnd,
  };
};
