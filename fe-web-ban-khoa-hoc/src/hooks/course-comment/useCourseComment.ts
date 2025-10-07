import {
  createComment,
  deleteComment,
  updateComment,
} from "@/lib/api/courseCommentApi";
import { useUserStore } from "@/stores/useUserStore";
import {
  ChildCommentResponse,
  ParentCommentResponse,
} from "@/type/course-comment";
import { showConfirm, showError } from "@/utils/Notification";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function useCourseComment() {
  const queryClient = useQueryClient();
  const currentUser = useUserStore((s) => s.user);

  const createCommentMutation = useMutation({
    mutationFn: ({
      courseId,
      content,
      parentId,
    }: {
      courseId: number;
      content: string;
      parentId?: number;
    }) =>
      createComment({
        courseId: courseId,
        content,
        parentId,
      }),

    onMutate: async (variables) => {
      await queryClient.cancelQueries();

      const fakeId = Date.now();
      const fakeCm = {
        id: fakeId,
        content: variables.content,
        user: currentUser,
        created_at: new Date().toISOString(),
        reply_count: 0,
        course_id: variables.courseId,
        isPending: true, // trạng thái đang gửi
      };

      if (variables.parentId) {
        queryClient.setQueryData<ChildCommentResponse>(
          ["child-comments", variables.parentId],
          (old: any) => (old ? { ...old, data: [fakeCm, ...old.data] } : old)
        );
      } else {
        queryClient.setQueryData<ParentCommentResponse>(
          ["parent-comments", 1, variables.courseId],
          (old: any) => (old ? { ...old, data: [fakeCm, ...old.data] } : old)
        );
      }

      return { fakeId, ...variables }; // Trả về context để rollback
    },

    onError: (error: any, _vars, context) => {
      // rollback
      if (context?.parentId) {
        queryClient.setQueryData<any>(
          ["child-comments", context.parentId],
          (old: ChildCommentResponse) => {
            if (!old) return old;
            return {
              ...old,
              data: old.data.filter((c: any) => c.id !== context.fakeId),
            };
          }
        );
      } else {
        queryClient.setQueryData<any>(
          ["parent-comments", 1, context?.courseId],
          (old: ParentCommentResponse) => {
            if (!old) return old;
            return {
              ...old,
              data: old.data.filter((c) => c.id !== context?.fakeId),
            };
          }
        );
      }
    },

    onSuccess: (data, _vars, context) => {
      // update fake comment → comment thật (chỉ thay ID và các field mới từ API)
      if (!context) return;

      const updateList = (list: any[]) =>
        list.map((c) =>
          c.id === context.fakeId ? { ...c, ...data, isPending: false } : c
        );

      if (context.parentId) {
        queryClient.setQueryData<any>(
          ["child-comments", context.parentId],
          (old: ChildCommentResponse) => {
            if (!old) return old;
            return {
              ...old,
              data: updateList(old.data),
            };
          }
        );
      } else {
        queryClient.setQueryData<any>(
          ["parent-comments", 1, context.courseId],
          (old: ParentCommentResponse) => {
            if (!old) return old;
            return {
              ...old,
              data: updateList(old.data),
            };
          }
        );
      }
    },
  });

  const updateCommentMutation = useMutation({
    mutationFn: ({
      id,
      content,
      parentId,
    }: {
      id: number;
      content: string;
      parentId?: number | null;
    }) => updateComment({ id, content }),

    onMutate: async (variables) => {
      const { id, parentId } = variables;

      if (parentId) {
        await queryClient.cancelQueries({
          queryKey: ["child-comments", parentId],
        });
      } else {
        await queryClient.cancelQueries({ queryKey: ["parent-comments"] });
      }

      const prevParent = queryClient.getQueryData<ParentCommentResponse>([
        "parent-comments",
      ]);
      const prevChild = parentId
        ? queryClient.getQueryData<ParentCommentResponse>([
            "child-comments",
            parentId,
          ])
        : undefined;

      const applyPending = (list: any[]) =>
        list.map((c) =>
          c.id === id
            ? { ...c, content: variables.content, isPending: true }
            : c
        );

      if (parentId) {
        queryClient.setQueryData<ChildCommentResponse>(
          ["child-comments", parentId],
          (old) => (old ? { ...old, data: applyPending(old.data) } : old)
        );
      } else {
        queryClient.setQueriesData<ParentCommentResponse>(
          { queryKey: ["parent-comments"], exact: false },
          (old) => (old ? { ...old, data: applyPending(old.data) } : old)
        );
      }

      return { prevChild, prevParent, parentId, id };
    },
    onError: (_err, _vars, context) => {
      if (context?.parentId && context.prevChild) {
        queryClient.setQueryData<any>(
          ["child-comments", context.parentId],
          context.prevChild
        );
      } else {
        queryClient.setQueryData<any>(["parent-comments"], context?.prevParent);
      }
      showError({ title: "Lỗi", message: _err.message });
    },

    onSuccess: (_data, _vars, context) => {
      if (!context) return;

      const removePending = (list: any[]) =>
        list.map((c) => (c.id === context.id ? { ...c, isPending: false } : c));

      if (context.parentId) {
        queryClient.setQueryData<ChildCommentResponse>(
          ["child-comments", context.parentId],
          (old) => (old ? { ...old, data: removePending(old.data) } : old)
        );
      } else {
        queryClient.setQueriesData<ParentCommentResponse>(
          { queryKey: ["parent-comments"], exact: false },
          (old) => (old ? { ...old, data: removePending(old.data) } : old)
        );
      }
    },
  });

  const deleteCommentMutation = useMutation({
    mutationFn: ({ id, parentId }: { id: number; parentId?: number | null }) =>
      deleteComment(id),

    onMutate: async (variables) => {
      const { id, parentId } = variables;

      // Dừng query liên quan
      if (parentId) {
        await queryClient.cancelQueries({
          queryKey: ["child-comments", parentId],
        });
      } else {
        await queryClient.cancelQueries({ queryKey: ["parent-comments"] });
      }

      // Lưu cache cũ để rollback
      const prevParent = queryClient.getQueryData<ParentCommentResponse>([
        "parent-comments",
      ]);
      const prevChild = parentId
        ? queryClient.getQueryData<ParentCommentResponse>([
            "child-comments",
            parentId,
          ])
        : undefined;

      if (parentId) {
        queryClient.setQueryData<any>(
          ["child-comments", parentId],
          (old: ChildCommentResponse) => {
            if (!old) return old;

            return {
              ...old,
              data: old.data.filter((c: any) => c.id !== id),
            };
          }
        );
      } else {
        queryClient.setQueryData<any>(
          ["parent-comments"],
          (old: ParentCommentResponse) => {
            if (!old) return old;
            return {
              ...old,
              data: old.data.filter((c) => c.id !== id),
            };
          }
        );
      }

      // Trả context rollback
      return { prevParent, prevChild, parentId, id };
    },

    onError: (_err, _vars, context) => {
      if (context?.parentId && context.prevChild) {
        queryClient.setQueryData(
          ["child-comments", context.parentId],
          context.prevChild
        );
      } else if (context?.prevParent) {
        queryClient.setQueryData(["parent-comments"], context.prevParent);
      }

      showError({ title: "Lỗi", message: _err.message });
    },

    onSuccess: (_data, _vars, context) => {
      if (context.parentId) {
        queryClient.setQueryData(
          ["child-comments", context.parentId],
          (old: ChildCommentResponse) =>
            old
              ? { ...old, data: old.data.filter((c) => c.id !== context.id) }
              : old
        );
      } else {
        queryClient.setQueriesData(
          { queryKey: ["parent-comments"], exact: false },
          (old: ParentCommentResponse) =>
            old
              ? { ...old, data: old.data.filter((c) => c.id !== context.id) }
              : old
        );
      }
    },
  });

  const handleCreateComment = (opts: {
    courseId: number;
    content: string;
    parentId?: number;
  }) => {
    createCommentMutation.mutate(opts, {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: opts.parentId
            ? ["child-comments", opts.parentId]
            : ["parent-comments", 1, opts.courseId],
        });
      },
    });
  };

  const handleUpdateComment = (opts: {
    id: number;
    content: string;
    parentId?: number | null;
  }) => {
    updateCommentMutation.mutate(opts);
  };

  const handleDeleteComment = (opts: {
    id: number;
    parentId?: number | null;
  }) => {
    showConfirm({
      title: "Xoá bình luận",
      message: "Bạn có chắc muốn xoá bình luận này?",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteCommentMutation.mutate(opts);
      }
    });
  };

  return { handleCreateComment, handleUpdateComment, handleDeleteComment };
}
