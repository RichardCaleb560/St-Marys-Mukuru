// app/api/mpesa/callback/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const callbackData = await request.json();

    // Log the callback data for debugging
    console.log('M-Pesa Callback received:', JSON.stringify(callbackData, null, 2));

    // Process the callback data
    const resultCode = callbackData?.Body?.stkCallback?.ResultCode;
    const resultDesc = callbackData?.Body?.stkCallback?.ResultDesc;
    const checkoutId = callbackData?.Body?.stkCallback?.CheckoutRequestID;

    if (resultCode === 0) {
      // Payment was successful
      const callbackMetadata = callbackData?.Body?.stkCallback?.CallbackMetadata?.Item || [];
      
      const amount = callbackMetadata.find((item: any) => item.Name === 'Amount')?.Value;
      const mpesaReceiptNumber = callbackMetadata.find((item: any) => item.Name === 'MpesaReceiptNumber')?.Value;
      const phoneNumber = callbackMetadata.find((item: any) => item.Name === 'PhoneNumber')?.Value;
      const transactionDate = callbackMetadata.find((item: any) => item.Name === 'TransactionDate')?.Value;

      console.log('Payment successful:', {
        amount,
        mpesaReceiptNumber,
        phoneNumber,
        transactionDate,
        checkoutId
      });

      // TODO: Update your database here
      // Save the transaction details to your database
      // Mark order as paid, send confirmation email, etc.

    } else {
      // Payment failed
      console.log('Payment failed:', {
        resultCode,
        resultDesc,
        checkoutId
      });

      // TODO: Update your database here
      // Mark transaction as failed, notify user, etc.
    }

    // Always return success to M-Pesa
    return NextResponse.json({
      ResultCode: 0,
      ResultDesc: 'Success'
    });

  } catch (error) {
    console.error('Callback processing error:', error);
    
    // Still return success to M-Pesa even if we have processing errors
    return NextResponse.json({
      ResultCode: 0,
      ResultDesc: 'Success'
    });
  }
}