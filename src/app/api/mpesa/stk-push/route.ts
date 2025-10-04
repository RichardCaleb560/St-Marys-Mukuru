// app/api/mpesa/stk-push/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { phoneNumber, amount } = await req.json();

    if (!phoneNumber || !amount) {
      return NextResponse.json(
        { success: false, error: "Missing phoneNumber or amount" },
        { status: 400 }
      );
    }

    // Step 1: Get access token
    const consumerKey = process.env.MPESA_CONSUMER_KEY;
    const consumerSecret = process.env.MPESA_CONSUMER_SECRET;

    if (!consumerKey || !consumerSecret) {
      return NextResponse.json(
        { success: false, error: "Server configuration error" },
        { status: 500 }
      );
    }

    const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString("base64");
    const tokenUrl =
      process.env.MPESA_ENVIRONMENT === "production"
        ? "https://api.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials"
        : "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials";

    const tokenRes = await fetch(tokenUrl, {
      headers: { Authorization: `Basic ${auth}` },
    });

    if (!tokenRes.ok) {
      const errorText = await tokenRes.text();
      return NextResponse.json(
        { success: false, error: "Failed to fetch access token", details: errorText },
        { status: tokenRes.status }
      );
    }

    const { access_token } = await tokenRes.json();

    // Step 2: Call STK push helper
    const stkResponse = await initiateSTKPush(
      access_token,
      phoneNumber,
      amount,
      "St Marys Mukuru Church Donation",
      "Donation for church fundraiser"
    );

    // ✅ Normalize Safaricom response
    if (stkResponse.ResponseCode === "0") {
      return NextResponse.json({ success: true, data: stkResponse });
    } else {
      return NextResponse.json({
        success: false,
        error: stkResponse.errorMessage || "STK push failed",
        data: stkResponse,
      });
    }
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: "Failed to initiate STK push", details: error.message || error },
      { status: 500 }
    );
  }
}

// helper function
function getTimestamp(): string {
  const now = new Date();
  const year = now.getFullYear().toString();
  const month = (now.getMonth() + 1).toString().padStart(2, "0");
  const day = now.getDate().toString().padStart(2, "0");
  const hours = now.getHours().toString().padStart(2, "0");
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const seconds = now.getSeconds().toString().padStart(2, "0");
  return `${year}${month}${day}${hours}${minutes}${seconds}`;
}

async function initiateSTKPush(
  accessToken: string,
  phoneNumber: string,
  amount: number,
  accountReference: string,
  transactionDesc: string
) {
  const businessShortCode = process.env.MPESA_BUSINESS_SHORTCODE!;
  const passkey = process.env.MPESA_PASSKEY!;
  const callbackUrl = process.env.MPESA_CALLBACK_URL!;

  const timestamp = getTimestamp();
  const password = Buffer.from(businessShortCode + passkey + timestamp).toString("base64");

  const url =
    process.env.MPESA_ENVIRONMENT === "production"
      ? "https://api.safaricom.co.ke/mpesa/stkpush/v1/processrequest"
      : "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest";

  const payload = {
    BusinessShortCode: businessShortCode,
    Password: password,
    Timestamp: timestamp,
    TransactionType: "CustomerPayBillOnline",
    Amount: amount,
    PartyA: phoneNumber,
    PartyB: businessShortCode,
    PhoneNumber: phoneNumber,
    CallBackURL: callbackUrl,
    AccountReference: accountReference,
    TransactionDesc: transactionDesc,
  };

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();
  return data;
}
