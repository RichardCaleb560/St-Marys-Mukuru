// lib/mpesa-utils.ts
import { supabase } from '@/app/lib/supabase';

export interface Transaction {
  id: number;
  merchant_request_id: string;
  checkout_request_id: string;
  result_code: number;
  result_description: string;
  amount: number | null;
  mpesa_receipt_number: string | null;
  transaction_date: string | null;
  phone_number: string | null;
  status: 'success' | 'failed' | 'pending';
  created_at: string;
  updated_at: string;
}

export async function checkPaymentStatus(checkoutRequestID: string): Promise<Transaction | null> {
  try {
    const { data, error } = await supabase
      .from('mpesa_transactions')
      .select('*')
      .eq('checkout_request_id', checkoutRequestID)
      .single();

    if (error) {
      console.error('Error checking payment status:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error checking payment status:', error);
    return null;
  }
}

export async function getPaymentsByPhone(phoneNumber: string): Promise<Transaction[]> {
  try {
    const { data, error } = await supabase
      .from('mpesa_transactions')
      .select('*')
      .eq('phone_number', phoneNumber)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching payments:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error fetching payments:', error);
    return [];
  }
}

export async function getSuccessfulPayments(): Promise<Transaction[]> {
  try {
    const { data, error } = await supabase
      .from('mpesa_transactions')
      .select('*')
      .eq('status', 'success')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching successful payments:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error('Error fetching successful payments:', error);
    return [];
  }
}

export async function getPaymentByReceipt(mpesaReceiptNumber: string): Promise<Transaction | null> {
  try {
    const { data, error } = await supabase
      .from('mpesa_transactions')
      .select('*')
      .eq('mpesa_receipt_number', mpesaReceiptNumber)
      .single();

    if (error) {
      console.error('Error fetching payment by receipt:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error fetching payment by receipt:', error);
    return null;
  }
}