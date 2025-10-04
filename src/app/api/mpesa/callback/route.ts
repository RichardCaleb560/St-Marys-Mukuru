// app/api/mpesa/callback/route.ts
import { NextRequest, NextResponse } from 'next/server';

interface CallbackMetadataItem {
  Name: string;
  Value: string | number;
}

interface CallbackMetadata {
  Item: CallbackMetadataItem[];
}

interface StkCallback {
  MerchantRequestID: string;
  CheckoutRequestID: string;
  ResultCode: number;
  ResultDesc: string;
  CallbackMetadata?: CallbackMetadata;
}

interface CallbackBody {
  Body: {
    stkCallback: StkCallback;
  };
}

interface MpesaResponse {
  ResultCode: number;
  ResultDesc: string;
}

export async function POST(request: NextRequest): Promise<NextResponse<MpesaResponse>> {
  try {
    const callbackData: CallbackBody = await request.json();

    // Log the callback for debugging
    console.log('M-Pesa Callback:', JSON.stringify(callbackData, null, 2));

    // Process the callback data
    const stkCallback = callbackData.Body.stkCallback;
    const resultCode = stkCallback.ResultCode;
    const resultDesc = stkCallback.ResultDesc;

    if (resultCode === 0) {
      // Successful payment
      const callbackMetadata = stkCallback.CallbackMetadata;
      
      if (callbackMetadata) {
        const items = callbackMetadata.Item;
        
        const amount = items.find((item: CallbackMetadataItem) => item.Name === 'Amount')?.Value;
        const mpesaReceiptNumber = items.find((item: CallbackMetadataItem) => item.Name === 'MpesaReceiptNumber')?.Value;
        const phoneNumber = items.find((item: CallbackMetadataItem) => item.Name === 'PhoneNumber')?.Value;

        // TODO: Update your database with the payment details
        console.log('Payment successful:', {
          amount,
          mpesaReceiptNumber,
          phoneNumber
        });
      }

    } else {
      // Failed payment
      console.log('Payment failed:', resultDesc);
    }

    // Always return success to M-Pesa
    return NextResponse.json({
      ResultCode: 0,
      ResultDesc: 'Success'
    });

  } catch (error: unknown) {
    console.error('Callback processing error:', error);
    
    // Still return success to M-Pesa to avoid retries
    return NextResponse.json({
      ResultCode: 0,
      ResultDesc: 'Success'
    });
  }
}