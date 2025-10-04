// app/api/mpesa/callback/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const callbackData = await request.json();

    // Log the callback for debugging
    console.log('M-Pesa Callback:', JSON.stringify(callbackData, null, 2));

    // Process the callback data
    const resultCode = callbackData.Body.stkCallback.ResultCode;
    const resultDesc = callbackData.Body.stkCallback.ResultDesc;

    if (resultCode === 0) {
      // Successful payment
      const callbackMetadata = callbackData.Body.stkCallback.CallbackMetadata;
      const items = callbackMetadata.Item;
      
      const amount = items.find((item: any) => item.Name === 'Amount')?.Value;
      const mpesaReceiptNumber = items.find((item: any) => item.Name === 'MpesaReceiptNumber')?.Value;
      const phoneNumber = items.find((item: any) => item.Name === 'PhoneNumber')?.Value;

      // TODO: Update your database with the payment details
      console.log('Payment successful:', {
        amount,
        mpesaReceiptNumber,
        phoneNumber
      });

    } else {
      // Failed payment
      console.log('Payment failed:', resultDesc);
    }

    // Always return success to M-Pesa
    return NextResponse.json({
      ResultCode: 0,
      ResultDesc: 'Success'
    });

  } catch (error) {
    console.error('Callback processing error:', error);
    
    // Still return success to M-Pesa to avoid retries
    return NextResponse.json({
      ResultCode: 0,
      ResultDesc: 'Success'
    });
  }
}