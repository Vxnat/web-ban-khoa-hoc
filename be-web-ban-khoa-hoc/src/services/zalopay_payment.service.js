import axios from "axios";
import CryptoJS from "crypto-js";
import moment from "moment";
import "dotenv/config";

const config = {
  app_id: "2554",
  key1: process.env.ZALOPAY_KEY_1,
  key2: process.env.ZALOPAY_KEY_2,
  endpoint: "https://sb-openapi.zalopay.vn/v2/create",
};

// Tạo đơn hàng ZaloPay
export const createPayment = async (transaction_id, amount) => {
  const embed_data = {
    //sau khi hoàn tất thanh toán sẽ đi vào link này (thường là link web thanh toán thành công của mình)
    redirecturl: "http://localhost:3000/dashboard/user",
  };

  const items = [{}];

  const order = {
    app_id: config.app_id,
    app_trans_id: `${moment().format("YYMMDD")}_${transaction_id}`,
    app_user: "user123",
    app_time: Date.now(), // miliseconds
    item: JSON.stringify(items),
    embed_data: JSON.stringify(embed_data),
    amount: amount,
    //khi thanh toán xong, zalopay server sẽ POST đến url này để thông báo cho server của mình
    //Chú ý: cần dùng ngrok để public url thì Zalopay Server mới call đến được
    callback_url:
      "https://blindly-uncommon-skunk.ngrok-free.app/api/payments/zalopay-callback",
    description: `UNICA - Payment for the order #${transaction_id}`,
    bank_code: "",
  };

  // appid|app_trans_id|appuser|amount|apptime|embeddata|item
  const data =
    config.app_id +
    "|" +
    order.app_trans_id +
    "|" +
    order.app_user +
    "|" +
    order.amount +
    "|" +
    order.app_time +
    "|" +
    order.embed_data +
    "|" +
    order.item;
  order.mac = CryptoJS.HmacSHA256(data, config.key1).toString();

  try {
    const response = await axios.post(config.endpoint, null, { params: order });

    const data = response.data;
    console.log(data);

    if (data.return_code !== 1) {
      throw error;
    }

    return data;
  } catch (error) {
    throw new Error("Không thể tạo yêu cầu thanh toán Zalopay");
  }
};

export const callback = async (body) => {
  let result = {};
  try {
    let dataStr = body.data;
    let reqMac = body.mac;
    // Gán dữ liệu giao dịch ZaloPay gọi về cho ứng dụng
    result.payment_response_data = dataStr;

    let mac = CryptoJS.HmacSHA256(dataStr, config.key2).toString();

    // kiểm tra callback hợp lệ (đến từ ZaloPay server)
    if (reqMac !== mac) {
      // callback không hợp lệ
      result.return_code = -1;
      result.return_message = "mac not equal";
    } else {
      // thanh toán thành công
      // merchant cập nhật trạng thái cho đơn hàng ở đây

      result.return_code = 1;
      result.return_message = "success";
    }
  } catch (ex) {
    console.log("lỗi:::" + ex.message);
    result.return_code = 0; // ZaloPay server sẽ callback lại (tối đa 3 lần)
    result.return_message = ex.message;
  }

  // thông báo kết quả cho ZaloPay server
  return result;
};
