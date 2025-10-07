import { Button } from "../../button";

export default function CategoryCard({
  cat,
  handleOpenDialog,
  handleDeleteCategory,
}: {
  cat: any;
  handleOpenDialog: (data: any) => void;
  handleDeleteCategory: (id: number) => void;
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-center gap-2">
      <Button
        size="sm"
        variant="ghost"
        onClick={() =>
          handleOpenDialog({
            parentId: cat.id,
          })
        }
      >
        ➕ Thêm con
      </Button>
      <Button
        size="sm"
        variant="ghost"
        onClick={() =>
          handleOpenDialog({
            editId: cat.id,
            editName: cat.name,
          })
        }
      >
        ✏️ Sửa
      </Button>
      <Button
        size="sm"
        variant="ghost"
        onClick={() => handleDeleteCategory(cat.id)}
      >
        🗑 Xoá
      </Button>
    </div>
  );
}
