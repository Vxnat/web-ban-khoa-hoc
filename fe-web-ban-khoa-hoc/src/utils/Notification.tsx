import Swal, { SweetAlertIcon } from "sweetalert2";

// Thông báo thành công
export const showSuccess = ({
  title,
  message,
}: {
  title: string;
  message: string;
}) => {
  return Swal.fire({
    icon: "success",
    title: title,
    text: message,
    showConfirmButton: false,
    timer: 3000, // Tự động đóng sau 3 giây
    timerProgressBar: true,
  });
};

// Thông báo lỗi
export const showError = ({
  title,
  message,
}: {
  title: string;
  message: string;
}) => {
  return Swal.fire({
    icon: "error",
    title: title,
    text: message,
    showConfirmButton: false,
  });
};

// Thông báo cảnh báo
export const showWarning = ({
  title,
  message,
}: {
  title: string;
  message: string;
}) => {
  return Swal.fire({
    icon: "warning",
    title: title,
    text: message,
    showConfirmButton: true,
    confirmButtonText: "OK",
    cancelButtonText: "Hủy",
  });
};

// Thông báo xác nhận (ví dụ: xác nhận đăng xuất, xóa món ăn)
export const showConfirm = ({
  title,
  message,
}: {
  title: string;
  message: string;
}) => {
  return Swal.fire({
    icon: "question",
    title: title,
    text: message,
    showCancelButton: true,
    confirmButtonText: "Xác nhận",
    cancelButtonText: "Hủy",
  });
};

export const showInfo = ({
  title,
  message,
}: {
  title: string;
  message: string;
}) => {
  return Swal.fire({
    icon: "info",
    title: title,
    text: message,
    showConfirmButton: false,
  });
};

export const showToast = ({
  icon,
  title,
  message,
}: {
  icon: SweetAlertIcon;
  title: string;
  message: string;
}) => {
  return Swal.fire({
    icon: icon,
    title: title,
    toast: true,
    position: "top-end",
    text: message,
    showConfirmButton: false,
    timer: 3000, // Tự động đóng sau 3 giây
    timerProgressBar: true,
  });
};

export const showCustom = (custom: {}) => {
  return Swal.fire(custom);
};
