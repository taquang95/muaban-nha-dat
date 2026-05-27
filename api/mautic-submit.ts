import type { VercelRequest, VercelResponse } from "@vercel/node";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Bơi qua rào cản CORS bằng cách thiết lập các Header phản hồi CORS cần thiết
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS,POST");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version"
  );

  // Xử lý các yêu cầu pre-flight OPTIONS từ trình duyệt
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Chỉ chấp nhận phương thức POST" });
  }

  try {
    const { name, email } = req.body;

    const mauticUrl = "https://crm.nambds.vn";
    const mauticFormId = "13";
    const fieldName = "firstname";
    const fieldEmail = "email";

    const submitUrl = `${mauticUrl.replace(/\/$/, "")}/form/submit?formId=${mauticFormId}`;

    // Xây dựng tham số x-www-form-urlencoded chuẩn cấu trúc Mautic Form mong muốn
    const params = new URLSearchParams();
    params.append("mauticform[formId]", mauticFormId);
    params.append("mauticform[formName]", "cam_nang_bds_2026");
    params.append(`mauticform[${fieldName}]`, name || "");
    params.append(`mauticform[${fieldEmail}]`, email || "");

    const response = await fetch(submitUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "X-Requested-With": "XMLHttpRequest",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
      },
      body: params.toString()
    });

    const responseText = await response.text();

    if (!response.ok) {
      throw new Error(`Mautic phản hồi mã lỗi: ${response.status}`);
    }

    return res.status(200).json({
      success: true,
      message: "Đồng bộ lead với Mautic thành công qua Vercel Serverless Function bảo mật.",
      status: response.status
    });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      error: err.message || "Không thể kết nối đến máy chủ Mautic CRM"
    });
  }
}
