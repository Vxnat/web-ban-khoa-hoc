import Link from "next/link";
import notFound from "@/public/gif/not-found.gif";
import Image from "next/image";

export default function Component() {
  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-linear-to-r from-[#43C6AC] to-[#F8FFAE] px-4 py-12 dark:bg-gray-950">
      <div className="container mx-auto flex max-w-3xl flex-col-reverse items-center gap-8 md:flex-row md:gap-12">
        <div className="flex flex-1 flex-col items-center justify-center space-y-4 text-center md:items-start md:text-left">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl text-white">
            Oops!
          </h1>
          <p className="max-w-[450px] text-gray-600 dark:text-gray-400">
            Trang bạn tìm hiện không có sẵn . Hãy trở lại trang chủ
          </p>
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-md bg-linear-to-r from-[#36D1DC] to-[#5B86E5] hover:opacity-80 px-6 text-sm font-medium text-gray-50 shadow transition-colors hover:bg-gray-900/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-950 disabled:pointer-events-none disabled:opacity-50 dark:bg-gray-50 dark:text-gray-900 dark:hover:bg-gray-50/90 dark:focus-visible:ring-gray-300"
            prefetch={false}
          >
            Trang chủ
          </Link>
        </div>
        <div className="flex flex-1 justify-center">
          <Image
            src={notFound}
            alt="404 Illustration"
            className="max-w-[300px] md:max-w-[500px] object-cover aspect-auto rounded-2xl"
          />
        </div>
      </div>
    </div>
  );
}
