import { createHmac } from "crypto";
import axios from "axios";
import CustomError from "../exception/CustomError.js";
import { StatusCodes } from "http-status-codes";
import "dotenv/config";

// Tạo đơn hàng Momo
export const createPayment = async (odI, amount) => {
  const accessKey = process.env.MOMO_ACCESS_KEY;
  const secretKey = process.env.MOMO_SECRET_KEY;
  const orderInfo = "Thanh toán với MoMo";
  const partnerCode = "MOMO";
  const redirectUrl = "http://localhost:3000/dashboard/user";
  const ipnUrl =
    "https://blindly-uncommon-skunk.ngrok-free.app/api/payments/momo-callback";
  const requestType = "payWithMethod";
  const orderId = odI;
  const requestId = orderId;
  const extraData = "";
  const orderGroupId = "";
  const autoCapture = true;
  const lang = "vi";

  // Chuỗi raw signature cần ký
  const rawSignature =
    `accessKey=${accessKey}&amount=${amount}&extraData=${extraData}` +
    `&ipnUrl=${ipnUrl}&orderId=${orderId}&orderInfo=${orderInfo}` +
    `&partnerCode=${partnerCode}&redirectUrl=${redirectUrl}` +
    `&requestId=${requestId}&requestType=${requestType}`;

  // Tạo chữ ký
  const signature = createHmac("sha256", secretKey)
    .update(rawSignature)
    .digest("hex");

  // Tạo body gửi đến MoMo
  const requestBody = {
    partnerCode: partnerCode,
    partnerName: "Test",
    storeId: "MomoTestStore",
    requestId: requestId,
    amount: amount,
    orderId: orderId,
    orderInfo: orderInfo,
    redirectUrl: redirectUrl,
    ipnUrl: ipnUrl,
    lang: lang,
    requestType: requestType,
    autoCapture: autoCapture,
    extraData: extraData,
    orderGroupId: orderGroupId,
    signature: signature,
  };

  try {
    const response = await axios.post(
      "https://test-payment.momo.vn/v2/gateway/api/create",
      requestBody,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return response.data; // Trả về dữ liệu MoMo trả về (gồm payUrl, resultCode, message, ...)
  } catch (error) {
    throw new CustomError(
      "Không thể tạo yêu cầu thanh toán MoMo",
      StatusCodes.BAD_REQUEST
    );
  }
};

// Kiểm tra trạng thái thanh toán
export const checkStatus = async (orderId) => {
  try {
    // const signature = accessKey=$accessKey&orderId=$orderId&partnerCode=$partnerCode
    // &requestId=$requestId
    const accessKey = process.env.MOMO_ACCESS_KEY;
    const secretKey = process.env.MOMO_SECRET_KEY;
    const rawSignature = `accessKey=${accessKey}&orderId=${orderId}&partnerCode=MOMO&requestId=${orderId}`;

    const signature = createHmac("sha256", secretKey)
      .update(rawSignature)
      .digest("hex");

    const requestBody = JSON.stringify({
      partnerCode: "MOMO",
      requestId: orderId,
      orderId: orderId,
      signature: signature,
      lang: "vi",
    });

    // options for axios
    const options = {
      method: "POST",
      url: "https://test-payment.momo.vn/v2/gateway/api/query",
      headers: {
        "Content-Type": "application/json",
      },
      data: requestBody,
    };

    const result = await axios(options);

    return result.data;
  } catch (error) {
    console.log(error);
    throw new CustomError(
      "Không thể tạo yêu cầu kiểm tra trạng thái thanh toán MoMo",
      StatusCodes.BAD_REQUEST
    );
  }
};
