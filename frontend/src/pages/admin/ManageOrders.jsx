// نفس imports زي ما هي
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { orderAPI } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { FiEye, FiX, FiPrinter, FiFilter } from 'react-icons/fi';

const statuses = ['pending', 'confirmed', 'shipped', 'delivered', 'rejected'];

const statusColorClasses = {
  pending: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  confirmed: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  shipped: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  delivered: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  rejected: 'bg-rose-500/10 text-rose-400 border-rose-500/20'
};

const ManageOrders = () => {
  const toast = useToast();
  const { t } = useTranslation();

  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => { load(); }, [filter]);

  const load = async () => {
    const { data } = await orderAPI.getAll({
      status: filter || undefined,
      limit: 100
    });
    setOrders(data.orders);
  };

  const updateStatus = async (id, status) => {
    try {
      await orderAPI.updateStatus(id, { status });
      toast.success('Updated');
      load();
    } catch {
      toast.error('Failed');
    }
  };

  return (
    <div className="min-h-screen bg-[#070a12] text-white p-6">

      {/* TABLE */}
      <div className="overflow-x-auto border border-slate-900 rounded-xl">
        <table className="w-full text-left">

          <thead className="bg-slate-950">
            <tr>
              <th className="p-4">Order</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Total</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.map(order => (
              <tr key={order._id} className="border-t border-slate-900">

                <td className="p-4">{order.orderNumber}</td>
                <td className="p-4">{order.user?.name}</td>
                <td className="p-4">{order.grandTotal} EGP</td>

                {/* ✅ FIXED SELECT */}
                <td className="p-4">

                  <div className="relative w-fit">

                    <select
                      value={order.status}
                      onChange={(e) => updateStatus(order._id, e.target.value)}
                      className={`
                        appearance-none
                        bg-[#0b1220]
                        border border-slate-800
                        text-white
                        px-4 py-2 pr-10
                        rounded-lg
                        text-sm font-bold uppercase
                        focus:outline-none focus:ring-1 focus:ring-slate-600
                      `}
                      style={{
                        colorScheme: 'dark' // مهم جدًا
                      }}
                    >
                      {statuses.map(s => (
                        <option
                          key={s}
                          value={s}
                          style={{
                            backgroundColor: '#0b1220',
                            color: '#ffffff'
                          }}
                        >
                          {s}
                        </option>
                      ))}
                    </select>

                    <FiFilter className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
                  </div>

                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
};

export default ManageOrders;