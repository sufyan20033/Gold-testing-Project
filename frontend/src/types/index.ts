

export interface User {
  username: string;
  password: string; 
}

export interface UserData{
  userId:number,
  userName:string,
  password:string
}

export interface Customer {
  customerId: number;
  customerName: string;
  category: string;
  phoneNumber: string;
  createdAt: string;
  userId: number;
}

export interface TestData {
  
  customerName: string;
  customerContact: string;
  sampleId: string;
  weight: string;
  purity: string;
  karat: string;
  method: string;
  testDate: string;
  technician: string;
  remarks: string;
  certificateNumber: string;
}

export interface TestReceipt {
  
  receiptNumber: number;
  customerId: number;  // FK for customer
  customerName: String;
  userId: number;
  weights: number[];
  sumOfWeight: number;
  rate: number;
  value : number;
  userName: string;
}

export interface ReceiptSummary {
  receiptNumber: number;
  userName: string;
  customerName: string;
  sumOfWeight: number;
  rate: number;
  value: number;
  createdAt: string;
}

export interface SalePurchaseRceipt{
  salePurchaseId?: number;
  saleOrPurchase: string;
  torp: string;
  weight: number;
  rate: number;
  value: number;
  userId: number;
  customerId: number;
}

export interface SalePurchaseSummary {
  salePurchaseId: number;
  userName: string;
  customerName: string;
  saleOrPurchase: string;
  torp: string;
  weight: number;
  rate: number;
  value: number;
  createdAt: string;
}
