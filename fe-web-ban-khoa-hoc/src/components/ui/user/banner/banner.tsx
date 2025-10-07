"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getAllActiveBanners } from "@/lib/api/bannerApi";
import { BannersResponse } from "@/type/banner";
import Link from "next/link";
import Image from "next/image";
import bannerImg from "@/public/img/banner.png";
import { SkeletonCourseCard } from "../../skeleton/user/skeleton-course-card";

export default function Banner() {
  const { data: banners, isLoading } = useQuery<BannersResponse>({
    queryKey: ["active-banners"],
    queryFn: getAllActiveBanners,
    placeholderData: keepPreviousData,
  });

  return (
    <div className="my-6">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 3000 }}
        slidesPerView={1} // ✅ bắt buộc để tính được số slide
        loop
        pagination={{ clickable: true }} // 👈 Bật dot có thể click
        className={`slider w-full md:h-[770px] h-[400px] shadow-lg shadow-[#43C6AC]/50 rounded-2xl overflow-hidden`}
      >
        {isLoading ? (
          <SkeletonCourseCard />
        ) : (
          banners?.data?.map((banner, index: number) => (
            <SwiperSlide key={index} className="relative w-full h-full">
              <Link href={banner.link_url ?? "/"}>
                <div className="relative w-full h-full">
                  <Image
                    src={banner.image_url || bannerImg}
                    alt={`Banner ${index + 1}`}
                    fill
                    className="object-cover rounded-xl"
                  />
                </div>
              </Link>
            </SwiperSlide>
          ))
        )}
      </Swiper>
    </div>
  );
}
