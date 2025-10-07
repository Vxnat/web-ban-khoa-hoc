"use client";

import { DndContext, closestCenter } from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { X } from "lucide-react";
import { useTagInput } from "@/hooks/tag-input/useTagInput";
import { Input } from "@/components/ui/input";

interface TagInputProps {
  value: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
  maxTagLength?: number;
}

function SortableTag({
  tag,
  index,
  onRemove,
}: {
  tag: string;
  index: number;
  onRemove: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({
      id: tag,
    });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      className="bg-primary/10 text-primary text-sm px-3 py-1 rounded-full flex items-center gap-1"
    >
      <div
        {...listeners}
        className="cursor-grab pr-1 text-muted-foreground hover:text-foreground"
        title="Kéo để sắp xếp"
      >
        ≡
      </div>
      <span>{tag}</span>
      <X
        size={14}
        className="cursor-pointer hover:text-destructive ml-1"
        onClick={onRemove}
      />
    </div>
  );
}

export function TagInput({
  value,
  onChange,
  placeholder = "Nhập thẻ...",
  maxTagLength = 30,
}: TagInputProps) {
  const {
    handleDragEnd,
    handleRemove,
    handleKeyDown,
    input,
    setInput,
    inputRef,
  } = useTagInput({ value, onChange, maxTagLength });

  return (
    <div className="w-full">
      <div className="border rounded-lg px-3 py-2 min-h-[44px] flex flex-wrap items-center gap-2">
        <DndContext
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={value}
            strategy={horizontalListSortingStrategy}
          >
            {value.map((tag, i) => (
              <SortableTag
                key={tag}
                tag={tag}
                index={i}
                onRemove={() => handleRemove(i)}
              />
            ))}
          </SortableContext>
        </DndContext>
        <Input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="flex-1 border-0 bg-transparent outline-none text-sm min-w-[100px]"
        />
      </div>
    </div>
  );
}
