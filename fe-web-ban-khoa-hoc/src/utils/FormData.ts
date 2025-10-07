import moment from "moment";

export const getChangedFields = (
  newFormData: Record<string, any>,
  oldFormData: Record<string, any>
): Record<string, any> => {
  const changedData: Record<string, any> = {};

  for (const [key, newVal] of Object.entries(newFormData)) {
    let oldVal = oldFormData[key];

    // Normalize numbers (in case they are string vs number like "0.00" vs 0)
    if (typeof newVal === "number" && typeof oldVal === "string") {
      oldVal = Number(oldVal);
    }

    if (typeof newVal === "string" && typeof oldVal === "number") {
      oldVal = oldVal.toString();
    }

    // Deep compare for arrays
    const bothAreArrays = Array.isArray(newVal) && Array.isArray(oldVal);
    if (bothAreArrays) {
      if (JSON.stringify(newVal) !== JSON.stringify(oldVal)) {
        changedData[key] = newVal;
      }
      continue;
    }

    // Handle null vs undefined
    if ((newVal ?? null) !== (oldVal ?? null)) {
      changedData[key] = newVal;
    }
  }

  return changedData;
};

/**
 * Xóa các field có giá trị rỗng khỏi object:
 * - string rỗng ("")
 * - undefined
 * - null
 * - mảng rỗng []
 */
export const cleanFormData = <T extends Record<string, any>>(
  data: T
): Partial<T> => {
  const cleaned: Partial<T> = {};

  for (const key in data) {
    const value = data[key];

    const isEmptyArray = Array.isArray(value) && value.length === 0;
    const isEmptyString = typeof value === "string" && value.trim() === "";

    if (
      value !== null &&
      value !== undefined &&
      !isEmptyString &&
      !isEmptyArray
    ) {
      cleaned[key] = value;
    }
  }

  return cleaned;
};

export function formatCurrency(amount: number) {
  return Math.round(amount).toLocaleString("vi-VN") + "đ";
}

export function getPercentage(original: number, discount: number) {
  return Math.round(((original - discount) / original) * 100);
}

export function formatSeconds(seconds: number): string {
  if (seconds < 60) {
    return `${seconds} giây`;
  } else if (seconds < 3600) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes} phút${
      remainingSeconds > 0 ? ` ${remainingSeconds} giây` : ""
    }`;
  } else {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;
    let result = `${hours} giờ`;
    if (minutes > 0) result += ` ${minutes} phút`;
    if (remainingSeconds > 0) result += ` ${remainingSeconds} giây`;
    return result;
  }
}

export function formatElapsedDay(dateStr: string) {
  const target = moment(dateStr);
  const now = moment();

  if (!target.isValid()) return "Ngày không hợp lệ";

  const diffDays = target.diff(now, "days");
  const diffHours = target.diff(now, "hours");
  const diffMinutes = target.diff(now, "minutes");
  const diffSeconds = target.diff(now, "seconds");

  if (diffDays > 0) {
    return `Còn ${diffDays} ngày`;
  } else if (diffDays === 0 && diffHours > 0) {
    return `Còn ${diffHours} giờ`;
  } else if (diffHours <= 0 && diffMinutes > 0) {
    return `Còn ${diffMinutes} phút`;
  } else if (diffMinutes <= 0 && diffSeconds > 0) {
    return `Còn ${diffSeconds} giây`;
  }

  return "Đã hết hạn";
}

export function formatDateTime(dateStr: string) {
  if (!dateStr) return "";

  const date = new Date(dateStr);

  // Lấy thông tin ngày giờ
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0"); // tháng bắt đầu từ 0
  const year = date.getFullYear();

  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
}
