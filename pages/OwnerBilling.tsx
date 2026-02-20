
import React from 'react';
import { ReceiptIndianRupee, CreditCard, CheckCircle, Printer } from 'lucide-react';
import { Billing, User } from '../types';
import { formatINR } from '../utils/currency';

interface OwnerBillingProps {
  billings: Billing[];
  user: User;
  onPay: (id: string, status: 'Paid') => void;
}

const OwnerBilling: React.FC<OwnerBillingProps> = ({ billings, user, onPay }) => {
  const myBillings = billings.filter(b => b.ownerId === user.ownerId);

  const handlePrintInvoice = (bill: Billing) => {
    const printWindow = window.open('', '_blank', 'width=900,height=700');
    if (!printWindow) return;

    const rows = bill.items
      .map(
        item => `
          <tr>
            <td style="padding:10px;border-bottom:1px solid #e2e8f0;">${item.description}</td>
            <td style="padding:10px;border-bottom:1px solid #e2e8f0;text-align:right;">${formatINR(item.price)}</td>
          </tr>
        `
      )
      .join('');

    printWindow.document.write(`
      <html>
        <head><title>Invoice ${bill.id}</title></head>
        <body style="font-family:Arial,sans-serif;padding:24px;color:#0f172a;">
          <h1 style="margin:0 0 8px;">VetCare Pro Invoice</h1>
          <p style="margin:0 0 18px;color:#475569;">Invoice #${bill.id.slice(-6)} | Date: ${bill.date}</p>
          <table style="width:100%;border-collapse:collapse;margin-top:10px;">
            <thead>
              <tr>
                <th style="text-align:left;padding:10px;background:#f8fafc;border-bottom:1px solid #cbd5e1;">Description</th>
                <th style="text-align:right;padding:10px;background:#f8fafc;border-bottom:1px solid #cbd5e1;">Amount</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
          <div style="margin-top:20px;text-align:right;">
            <p style="font-size:18px;font-weight:700;margin:0;">Total: ${formatINR(bill.amount)}</p>
            <p style="color:#64748b;margin:4px 0 0;">Status: ${bill.status}</p>
          </div>
        </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Invoices & Payments</h1>
      <div className="grid gap-4">
        {myBillings.map(bill => (
          <div key={bill.id} className="bg-white p-6 rounded-2xl border shadow-sm flex items-center justify-between">
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center">
                   <ReceiptIndianRupee size={24} />
                </div>
                <div>
                   <h4 className="font-bold">Invoice #{bill.id.slice(-6)}</h4>
                   <p className="text-xs text-slate-500">Service Date: {bill.date}</p>
                   <p className="text-lg font-bold text-slate-900 mt-1">{formatINR(bill.amount)}</p>
                </div>
             </div>
             
             <div className="flex items-center gap-2">
               <button
                 onClick={() => handlePrintInvoice(bill)}
                 className="border border-blue-200 text-blue-700 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-blue-50"
               >
                 <Printer size={16} /> Print Bill
               </button>
               {bill.status === 'Paid' ? (
                 <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
                   <CheckCircle size={18} /> Settled
                 </div>
               ) : (
                 <button
                   onClick={() => onPay(bill.id, 'Paid')}
                   className="bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-blue-700"
                 >
                   <CreditCard size={18} /> Pay Now
                 </button>
               )}
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OwnerBilling;
