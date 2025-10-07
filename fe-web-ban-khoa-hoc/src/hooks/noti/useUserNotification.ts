import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
import {
  getMyNoification,
  markAsReadPersonalNotis,
} from "@/lib/api/userNotificationApi";
import {
  GlobalNotificationResponse,
  PersonalNotificationResponse,
} from "@/type/notification";
import {
  getGlobalNotifications,
  markAsReadGlobalNotis,
} from "@/lib/api/globalNotificationApi";
import { useEffect, useState } from "react";

export default function useUserNotification() {
  const [openNoti, setOpenNoti] = useState(false);
  const [tab, setTab] = useState("personal");

  // Personal notifications
  const {
    data: myNotifications,
    fetchNextPage: fetchMyNotifications,
    hasNextPage: hasMoreMyNotifications,
    isFetchingNextPage: isFetchingMyNotifications,
    status: myNotiStatus,
  } = useInfiniteQuery<PersonalNotificationResponse>({
    queryKey: ["my-notifications"],
    queryFn: ({ pageParam = 1 }) =>
      getMyNoification({
        limit: 5,
        page: Number(pageParam),
      }),
    getNextPageParam: (lastPage) => {
      // Xác định page tiếp theo
      return lastPage.hasMore ? lastPage.nextPage : undefined;
    },
    placeholderData: keepPreviousData,
    initialPageParam: 1,
    enabled: openNoti && tab === "personal",
  });

  // Global notifications
  const {
    data: globalNotifications,
    fetchNextPage: fetchGlobalNotifications,
    hasNextPage: hasMoreGlobalNotifications,
    isFetchingNextPage: isFetchingGlobalNotifications,
    status: globalNotiStatus,
  } = useInfiniteQuery<GlobalNotificationResponse>({
    queryKey: ["global-notifications"],
    queryFn: ({ pageParam = 1 }) =>
      getGlobalNotifications({
        limit: 5,
        page: Number(pageParam),
      }),
    getNextPageParam: (lastPage) => {
      // Xác định page tiếp theo
      return lastPage.hasMore ? lastPage.nextPage : undefined;
    },
    placeholderData: keepPreviousData,
    initialPageParam: 1,
    enabled: openNoti && tab === "general",
  });

  // Mark all personal-notifications as read
  const markAsReadUserNoti = async () => {
    await markAsReadPersonalNotis(
      myNotifications?.pages.flatMap((page) =>
        page.data.filter((noti) => !noti.is_read).map((noti) => noti.id)
      ) ?? []
    );
  };

  // Mark all global-notifications as read
  const markAsReadGlobalNoti = async () => {
    await markAsReadGlobalNotis(
      globalNotifications?.pages.flatMap((page) =>
        page.data.filter((noti) => !noti.is_read).map((noti) => noti.id)
      ) ?? []
    );
  };

  useEffect(() => {
    if (openNoti) {
      if (tab === "personal") {
        markAsReadUserNoti();
      } else {
        markAsReadGlobalNoti();
      }
    }
  }, [openNoti, tab]);

  return {
    openNoti,
    setOpenNoti,
    tab,
    setTab,
    myNotifications,
    fetchMyNotifications,
    hasMoreMyNotifications,
    isFetchingMyNotifications,
    myNotiStatus,
    globalNotifications,
    fetchGlobalNotifications,
    hasMoreGlobalNotifications,
    isFetchingGlobalNotifications,
    globalNotiStatus,
  };
}
