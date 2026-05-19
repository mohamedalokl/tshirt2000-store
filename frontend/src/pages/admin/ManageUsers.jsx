import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { userAPI } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { FiShield, FiTrash2, FiShieldOff } from 'react-icons/fi';

const ManageUsers = () => {
  const toast = useToast();
  const { t } = useTranslation();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { load(); }, []);

  const load = async () => {
    try { const { data } = await userAPI.getAll(); setUsers(data.users); } catch (err) {}
    setLoading(false);
  };

  const handleBlock = async (id) => {
    try { const { data } = await userAPI.toggleBlock(id); toast.success(data.message); load(); } catch (err) { toast.error(t('admin.failed')); }
  };

  const handleDelete = async (id) => {
    if (!confirm(t('admin.deleteConfirm'))) return;
    try { await userAPI.delete(id); toast.success(t('admin.deleted')); load(); } catch (err) { toast.error(t('admin.failed')); }
  };

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div></div>;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white">{t('admin.users')}</h1>
        <p className="text-gray-400 mt-1">{users.length} {t('admin.customers')}</p>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead><tr className="border-b border-white/5">
              <th className="text-left p-4 text-sm text-gray-400 font-medium">{t('admin.name')}</th>
              <th className="text-left p-4 text-sm text-gray-400 font-medium">{t('login.email')}</th>
              <th className="text-left p-4 text-sm text-gray-400 font-medium">{t('register.phone')}</th>
              <th className="text-left p-4 text-sm text-gray-400 font-medium">{t('admin.status')}</th>
              <th className="text-left p-4 text-sm text-gray-400 font-medium">{t('admin.joinedDate')}</th>
              <th className="text-left p-4 text-sm text-gray-400 font-medium">{t('admin.actions')}</th>
            </tr></thead>
            <tbody>
              {users.map(user => (
                <tr key={user._id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="p-4"><div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center font-bold text-primary text-sm">{user.name?.[0]}</div>
                    <span className="text-sm text-white font-medium">{user.name}</span>
                  </div></td>
                  <td className="p-4 text-sm text-gray-400">{user.email}</td>
                  <td className="p-4 text-sm text-gray-400">{user.phone || '—'}</td>
                  <td className="p-4">
                    <span className={`badge ${user.isBlocked ? 'badge-danger' : 'badge-success'}`}>
                      {user.isBlocked ? t('orderStatus.rejected') : t('orderStatus.confirmed')}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-gray-400">{new Date(user.createdAt).toLocaleDateString()}</td>
                  <td className="p-4"><div className="flex gap-2">
                    <button onClick={() => handleBlock(user._id)}
                      className={`p-2 rounded-lg transition-all ${user.isBlocked ? 'hover:bg-emerald-500/10 text-gray-400 hover:text-emerald-400' : 'hover:bg-amber-500/10 text-gray-400 hover:text-amber-400'}`}
                      title={user.isBlocked ? 'Unblock' : 'Block'}>
                      {user.isBlocked ? <FiShield className="w-4 h-4" /> : <FiShieldOff className="w-4 h-4" />}
                    </button>
                    <button onClick={() => handleDelete(user._id)} className="p-2 rounded-lg hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-all"><FiTrash2 className="w-4 h-4" /></button>
                  </div></td>
                </tr>
              ))}
              {users.length === 0 && <tr><td colSpan="6" className="p-8 text-center text-gray-500">{t('admin.noUsers')}</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageUsers;
