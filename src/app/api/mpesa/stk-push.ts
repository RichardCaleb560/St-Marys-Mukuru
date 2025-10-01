// pages/api/mpesa/stk-push.ts
import type { NextApiRequest, NextApiResponse } from 'next';

interface STKPushRequest {
  phoneNumber: string;
  amount: number;
  accountReference: string;
  transactionDesc: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { phoneNumber, amount, accountReference, transactionDesc }: STKPushRequest = req.body;

    // Validate input
    if (!phoneNumber || !amount || !accountReference) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Format phone number (ensure it starts with 254)
    const formattedPhone = phoneNumber.startsWith('254') ? phoneNumber : `254${phoneNumber.substring(1)}`;

    // Get access token
    const accessToken = await getAccessToken();
    
    // Make STK push request
    const stkPushResponse = await initiateSTKPush(
      accessToken,
      formattedPhone,
      amount,
      accountReference,
      transactionDesc
    );

    res.status(200).json({
      success: true,
      data: stkPushResponse,
      message: 'STK push initiated successfully'
    });

  } catch (error) {
    console.error('STK Push error:', error);
    res.status(500).json({ 
      error: 'Failed to initiate STK push',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}

async function getAccessToken(): Promise<string> {
  const consumerKey = process.env.MPESA_CONSUMER_KEY;
  const consumerSecret = process.env.MPESA_CONSUMER_SECRET;
  
  if (!consumerKey || !consumerSecret) {
    throw new Error('M-Pesa credentials not configured');
  }

  const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString('base64');
  const url = process.env.MPESA_ENVIRONMENT === 'production' 
    ? 'https://api.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials'
    : 'https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials';

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Authorization': `Basic ${auth}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to get access token: ${response.statusText}`);
  }

  const data = await response.json();
  return data.access_token;
}

async function initiateSTKPush(
  accessToken: string,
  phoneNumber: string,
  amount: number,
  accountReference: string,
  transactionDesc: string
) {
  const businessShortCode = process.env.MPESA_BUSINESS_SHORTCODE;
  const passkey = process.env.MPESA_PASSKEY;
  const callbackUrl = process.env.MPESA_CALLBACK_URL;

  if (!businessShortCode || !passkey || !callbackUrl) {
    throw new Error('M-Pesa configuration incomplete');
  }

  const timestamp = new Date().toISOString().replace(/[-:.]/g, '').slice(0, -3);
  const password = Buffer.from(`${businessShortCode}${passkey}${timestamp}`).toString('base64');

  const stkPushUrl = process.env.MPESA_ENVIRONMENT === 'production'
    ? 'https://api.safaricom.co.ke/mpesa/stkpush/v1/processrequest'
    : 'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest';

  const requestBody = {
    BusinessShortCode: businessShortCode,
    Password: password,
    Timestamp: timestamp,
    TransactionType: 'CustomerPayBillOnline',
    Amount: amount,
    PartyA: phoneNumber,
    PartyB: businessShortCode,
    PhoneNumber: phoneNumber,
    CallBackURL: callbackUrl,
    AccountReference: accountReference,
    TransactionDesc: transactionDesc,
  };

  const response = await fetch(stkPushUrl, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`STK Push failed: ${response.statusText} - ${errorText}`);
  }

  return await response.json();
}