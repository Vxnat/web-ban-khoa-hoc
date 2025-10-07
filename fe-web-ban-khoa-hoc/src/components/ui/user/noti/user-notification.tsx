"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { BellRing } from "lucide-react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { Button } from "../../button";
import { ScrollArea } from "../../scroll-area";
import PersonalNotiCard from "../card/personal-noti-card";
import GeneralNotiCard from "../card/general-noti-card";
import Spinner from "../../spinner";
import { withAuth } from "@/components/hoc/withAuth";
import useUserNotification from "@/hooks/noti/useUserNotification";
import SkeletonNotificationCard from "../../skeleton/user/skeleton-notification-card";
function UserNotification() {
  const {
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
  } = useUserNotification();

  return (
    <Popover open={openNoti} onOpenChange={setOpenNoti}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          className="text-yellow-400 hover:text-yellow-500 relative"
        >
          <BellRing size={16} fill="currentColor" />
          <span
            className={`absolute top-0 right-0 w-2 h-2  rounded-full ${
              myNotifications?.pages[0].data.some((noti) => !noti.is_read) &&
              "animate-ping bg-red-500"
            }`}
          ></span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="md:w-[400px] w-screen" align="end">
        <div className="p-4 border-b">
          <h3 className="font-semibold text-base">Thông báo</h3>
        </div>
        <Tabs defaultValue={tab} className="p-4" onValueChange={setTab}>
          <TabsList className="w-full grid grid-cols-2 mb-4">
            <TabsTrigger
              value="personal"
              className="border-none data-[state=active]:bg-linear-to-r from-[#7F7FD5] via-[#86A8E7] to-[#91EAE4] data-[state=active]:text-white"
            >
              Riêng
            </TabsTrigger>
            <TabsTrigger
              value="general"
              className="border-none data-[state=active]:bg-linear-to-r from-[#7F7FD5] via-[#86A8E7] to-[#91EAE4] data-[state=active]:text-white"
            >
              Chung
            </TabsTrigger>
          </TabsList>

          {/* PERSONAL NOTIFICATIONS */}
          <TabsContent value="personal" className="space-y-3">
            <ScrollArea>
              <div className="max-h-96 p-4 space-y-2">
                {myNotiStatus === "pending" ? (
                  Array.from({ length: 2 }, (_, i) => (
                    <SkeletonNotificationCard key={i} />
                  ))
                ) : myNotifications?.pages[0].data &&
                  myNotifications?.pages[0].data.length > 0 ? (
                  myNotifications?.pages.flatMap((page) =>
                    page.data.map((noti) => (
                      <PersonalNotiCard key={noti.id} item={noti} />
                    ))
                  )
                ) : (
                  <div className="text-center text-gray-500 text-sm">
                    Không có thông báo
                  </div>
                )}
                <div className="flex justify-center">
                  {hasMoreMyNotifications && (
                    <Button
                      size="sm"
                      onClick={() => fetchMyNotifications()}
                      className="bg-linear-to-r from-[#7F7FD5] via-[#86A8E7] to-[#91EAE4] text-white"
                      disabled={
                        !hasMoreMyNotifications || isFetchingMyNotifications
                      }
                    >
                      {isFetchingMyNotifications ? (
                        <Spinner />
                      ) : hasMoreMyNotifications ? (
                        "Tải thêm"
                      ) : (
                        "Hết dữ liệu"
                      )}
                    </Button>
                  )}
                </div>
              </div>
            </ScrollArea>
          </TabsContent>

          {/* GENERAL NOTIFICATIONS */}
          <TabsContent value="general" className="space-y-3">
            <ScrollArea>
              <div className="max-h-96 p-4 space-y-2">
                {globalNotiStatus === "pending" ? (
                  Array.from({ length: 2 }, (_, i) => (
                    <SkeletonNotificationCard key={i} />
                  ))
                ) : globalNotifications?.pages[0].data &&
                  globalNotifications?.pages[0].data.length > 0 ? (
                  globalNotifications?.pages.flatMap((page) =>
                    page.data.map((noti) => (
                      <GeneralNotiCard key={noti.id} item={noti} />
                    ))
                  )
                ) : (
                  <div className="text-center text-gray-500 text-sm">
                    Không có thông báo
                  </div>
                )}
                <div className="flex justify-center">
                  {hasMoreGlobalNotifications && (
                    <Button
                      size="sm"
                      onClick={() => fetchGlobalNotifications()}
                      className="bg-linear-to-r from-[#7F7FD5] via-[#86A8E7] to-[#91EAE4] text-white"
                      disabled={
                        !hasMoreGlobalNotifications ||
                        isFetchingGlobalNotifications
                      }
                    >
                      {isFetchingGlobalNotifications ? (
                        <Spinner />
                      ) : hasMoreGlobalNotifications ? (
                        "Tải thêm"
                      ) : (
                        "Hết dữ liệu"
                      )}
                    </Button>
                  )}
                </div>
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </PopoverContent>
    </Popover>
  );
}

export default withAuth(UserNotification);
