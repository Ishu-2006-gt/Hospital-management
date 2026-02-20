
import React, { useState } from 'react';
import { ReceiptIndianRupee, Plus, CreditCard, Trash2, Printer } from 'lucide-react';
import { Billing, Owner, Pet } from '../types';
import Modal from '../components/Modal';
import { formatINR } from '../utils/currency';

interface BillingProps {
  billings: Billing[];
  owners: Owner[];
  pets: Pet[];
  onAdd: (bill: Billing) => void;
  onUpdateStatus: (id: string, status: Billing['status']) => void;
}

const BillingPage: React.FC<BillingProps> = ({ billings, owners, pets, onAdd, onUpdateStatus }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    ownerId: '',
    petId: '',
    items: [{ description: '', price: '' }]
  });

  const filteredPets = pets.filter(p => p.ownerId === formData.ownerId);

  const addItem = () => {
    setFormData({...formData, items: [...formData.items, { description: '', price: '' }]});
  };

  const removeItem = (index: number) => {
    setFormData({...formData, items: formData.items.filter((_, i) => i !== index)});
  };

  const updateItem = (index: number, field: 'description' | 'price', value: string) => {
    const newItems = [...formData.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setFormData({ ...formData, items: newItems });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const totalAmount = formData.items.reduce((acc, item) => acc + Number(item.price), 0);
    
    onAdd({
      id: 'b' + Date.now(),
      ownerId: formData.ownerId,
      petId: formData.petId,
      amount: totalAmount,
      status: 'Pending',
      date: new Date().toISOString().split('T')[0],
      items: formData.items.map(item => ({ description: item.description, price: Number(item.price) }))
    });
    setIsModalOpen(false);
    setFormData({ ownerId: '', petId: '', items: [{ description: '', price: '' }] });
  };

  const handlePrintInvoice = (bill: Billing) => {
    const owner = owners.find(o => o.id === bill.ownerId);
    const pet = pets.find(p => p.id === bill.petId);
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
        <head>
          <title>Invoice ${bill.id}</title>
        </head>
        <body style="font-family:Arial,sans-serif;padding:24px;color:#0f172a;">
          <h1 style="margin:0 0 8px;">VetCare Pro Invoice</h1>
          <p style="margin:0 0 18px;color:#475569;">Invoice #${bill.id.slice(-6).toUpperCase()} | Date: ${bill.date}</p>
          <div style="margin-bottom:14px;">
            <p style="margin:2px 0;"><strong>Client:</strong> ${owner?.name || '-'}</p>
            <p style="margin:2px 0;"><strong>Email:</strong> ${owner?.email || '-'}</p>
            <p style="margin:2px 0;"><strong>Patient:</strong> ${pet?.name || '-'}</p>
          </div>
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
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Financial Management</h1>
          <p className="text-slate-500">Track invoices, payments, and clinic revenue</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 flex items-center gap-2 text-sm font-medium shadow-sm"
        >
          <Plus size={18} /> Create Invoice
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-semibold">
            <tr>
              <th className="px-6 py-4">Invoice #</th>
              <th className="px-6 py-4">Client</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {billings.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-slate-400">No invoices found.</td>
              </tr>
            ) : (
              billings.map(bill => {
                const owner = owners.find(o => o.id === bill.ownerId);
                return (
                  <tr key={bill.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-mono font-bold text-slate-600 tracking-tight">#{bill.id.slice(-6).toUpperCase()}</td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-800">{owner?.name}</div>
                      <div className="text-xs text-slate-500">{owner?.email}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-500">{bill.date}</td>
                    <td className="px-6 py-4 font-bold text-slate-900">{formatINR(bill.amount)}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        bill.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' :
                        bill.status === 'Pending' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {bill.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handlePrintInvoice(bill)}
                          className="text-blue-600 hover:bg-blue-50 px-2 py-1 rounded-lg flex items-center gap-1 font-bold text-xs border border-blue-100 transition-colors"
                        >
                          <Printer size={14} /> Print / Save PDF
                        </button>
                        {bill.status !== 'Paid' && (
                          <button 
                            onClick={() => onUpdateStatus(bill.id, 'Paid')} 
                            className="text-emerald-600 hover:bg-emerald-50 px-2 py-1 rounded-lg flex items-center gap-1 font-bold text-xs border border-emerald-100 transition-colors"
                          >
                            <CreditCard size={14} /> Pay
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Invoice">
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto px-1">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Client</label>
              <select required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                value={formData.ownerId} onChange={e => setFormData({...formData, ownerId: e.target.value, petId: ''})}>
                <option value="">Select client...</option>
                {owners.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Patient (Pet)</label>
              <select required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none disabled:opacity-50"
                disabled={!formData.ownerId} value={formData.petId} onChange={e => setFormData({...formData, petId: e.target.value})}>
                <option value="">Select pet...</option>
                {filteredPets.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold text-slate-800 uppercase tracking-tight">Line Items</label>
              <button type="button" onClick={addItem} className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1">
                <Plus size={14} /> Add Line
              </button>
            </div>
            {formData.items.map((item, index) => (
              <div key={index} className="flex gap-2 items-start">
                <div className="flex-1 space-y-1">
                  <input required placeholder="Description (e.g. Vaccination)" className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-emerald-500"
                    value={item.description} onChange={e => updateItem(index, 'description', e.target.value)} />
                </div>
                <div className="w-24 space-y-1">
                  <input type="number" required placeholder="Price" className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-emerald-500"
                    value={item.price} onChange={e => updateItem(index, 'price', e.target.value)} />
                </div>
                {formData.items.length > 1 && (
                  <button type="button" onClick={() => removeItem(index)} className="p-2 text-slate-400 hover:text-red-500 mt-0.5">
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <div className="text-slate-500 text-sm">Total Amount: <span className="font-bold text-slate-900 text-lg">{formatINR(formData.items.reduce((acc, item) => acc + (Number(item.price) || 0), 0))}</span></div>
            <button type="submit" className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-emerald-700 transition-colors shadow-sm">
              Generate Invoice
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default BillingPage;
