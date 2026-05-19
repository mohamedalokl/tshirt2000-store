import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { productAPI } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { FiPlus, FiEdit2, FiTrash2, FiX, FiUpload } from 'react-icons/fi';

const defaultCats = ['t-shirts', 'hoodies', 'caps', 'sweatshirts', 'accessories'];
const sizeOpts = ['S', 'M', 'L', 'XL', 'XXL'];

const ManageProducts = () => {
  const toast = useToast();
  const { t } = useTranslation();
  const [products, setProducts] = useState([]);
  const [cats, setCats] = useState(defaultCats);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', price: '', discountPrice: '', category: 't-shirts', sizes: [], colors: [{ name: '', hex: '#ffffff' }], stock: '', featured: false, newCategory: '' });
  const [isAddingNewCategory, setIsAddingNewCategory] = useState(false);
  const [files, setFiles] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { load(); }, []);

  const load = async () => {
    try {
      const { data } = await productAPI.getAll({ limit: 1000 });
      setProducts(data.products);
      const uniqueCats = [...new Set(data.products.map(p => p.category))];
      setCats([...new Set([...defaultCats, ...uniqueCats])]);
    } catch (err) {}
    setLoading(false);
  };

  const openAdd = () => {
    setEditing(null);
    setForm({ name: '', description: '', price: '', discountPrice: '', category: cats[0] || 't-shirts', sizes: [], colors: [{ name: '', hex: '#ffffff' }], stock: '', featured: false, newCategory: '' });
    setFiles([]);
    setIsAddingNewCategory(false);
    setModal(true);
  };

  const openEdit = (p) => {
    setEditing(p);
    setForm({ name: p.name, description: p.description, price: p.price, discountPrice: p.discountPrice || '', category: p.category, sizes: p.sizes || [], colors: p.colors?.length ? p.colors : [{ name: '', hex: '#ffffff' }], stock: p.stock, featured: p.featured, newCategory: '' });
    setFiles([]);
    setIsAddingNewCategory(!cats.includes(p.category));
    setModal(true);
  };

  const toggleSize = (s) => setForm(p => ({ ...p, sizes: p.sizes.includes(s) ? p.sizes.filter(x => x !== s) : [...p.sizes, s] }));

  const updateColor = (idx, key, val) => {
    const cols = [...form.colors];
    cols[idx][key] = val;
    setForm(p => ({ ...p, colors: cols }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('name', form.name);
      fd.append('description', form.description);
      fd.append('price', form.price);
      fd.append('discountPrice', form.discountPrice || 0);
      const finalCategory = isAddingNewCategory && form.newCategory.trim() ? form.newCategory.toLowerCase().trim() : form.category;
      fd.append('category', finalCategory);
      fd.append('sizes', JSON.stringify(form.sizes));
      fd.append('colors', JSON.stringify(form.colors.filter(c => c.name)));
      fd.append('stock', form.stock);
      fd.append('featured', form.featured);
      files.forEach(f => fd.append('images', f));
      if (editing) {
        await productAPI.update(editing._id, fd);
        toast.success(t('admin.productUpdated'));
      } else {
        await productAPI.create(fd);
        toast.success(t('admin.productCreated'));
      }
      setModal(false);
      load();
    } catch (err) { toast.error(err.response?.data?.message || t('admin.failed')); }
    setSubmitting(false);
  };

  const handleDelete = async (id) => {
    if (!confirm(t('admin.deleteConfirm'))) return;
    try { await productAPI.delete(id); toast.success(t('admin.deleted')); load(); } catch (err) { toast.error(t('admin.failed')); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-gray-900 dark:text-white">{t('admin.products')}</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">{products.length} {t('admin.products')}</p>
        </div>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2"><FiPlus /> {t('admin.addProduct')}</button>
      </div>

      <div className="glass rounded-2xl overflow-hidden border border-gray-200 dark:border-white/5 bg-white dark:bg-transparent">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead><tr className="border-b border-gray-200 dark:border-white/5 bg-gray-50 dark:bg-transparent">
              <th className="text-left p-4 text-sm text-gray-600 dark:text-gray-400 font-medium">{t('admin.product')}</th>
              <th className="text-left p-4 text-sm text-gray-600 dark:text-gray-400 font-medium">{t('admin.category')}</th>
              <th className="text-left p-4 text-sm text-gray-600 dark:text-gray-400 font-medium">{t('admin.price')}</th>
              <th className="text-left p-4 text-sm text-gray-600 dark:text-gray-400 font-medium">{t('admin.stock')}</th>
              <th className="text-left p-4 text-sm text-gray-600 dark:text-gray-400 font-medium">{t('admin.sold')}</th>
              <th className="text-left p-4 text-sm text-gray-600 dark:text-gray-400 font-medium">{t('admin.actions')}</th>
            </tr></thead>
            <tbody>
              {products.map(p => (
                <tr key={p._id} className="border-b border-gray-100 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  <td className="p-4"><div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 dark:bg-dark-100 flex-shrink-0">
                      <img src={p.images?.[0]?.url || 'https://placehold.co/100/1a1a2e/e31b23?text=P'} alt="" className="w-full h-full object-cover" /></div>
                    <span className="text-sm text-gray-900 dark:text-white font-medium truncate max-w-[200px]">{p.name}</span>
                  </div></td>
                  <td className="p-4 text-sm text-gray-600 dark:text-gray-400 capitalize">{p.category}</td>
                  <td className="p-4 text-sm">{p.discountPrice > 0 ? <><span className="text-primary font-semibold">{p.discountPrice}</span> <span className="text-gray-400 dark:text-gray-500 line-through text-xs">{p.price}</span></> : <span className="text-gray-900 dark:text-white">{p.price}</span>} EGP</td>
                  <td className="p-4 text-sm"><span className={p.stock > 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}>{p.stock}</span></td>
                  <td className="p-4 text-sm text-gray-600 dark:text-gray-400">{p.soldCount}</td>
                  <td className="p-4"><div className="flex gap-2">
                    <button onClick={() => openEdit(p)} className="p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-500/10 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all"><FiEdit2 className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(p._id)} className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-all"><FiTrash2 className="w-4 h-4" /></button>
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setModal(false)}>
          <div className="glass bg-white dark:bg-dark-400 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">{editing ? t('admin.editProduct') : t('admin.addProduct')}</h2>
              <button onClick={() => setModal(false)} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400"><FiX className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div><label className="text-sm text-gray-700 dark:text-gray-400 mb-1 block">{t('admin.name')}</label><input value={form.name} onChange={e => setForm(p => ({...p, name: e.target.value}))} className="input-dark w-full" required /></div>
              <div><label className="text-sm text-gray-700 dark:text-gray-400 mb-1 block">{t('admin.description')}</label><textarea value={form.description} onChange={e => setForm(p => ({...p, description: e.target.value}))} className="input-dark w-full h-24 resize-none" required /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-sm text-gray-700 dark:text-gray-400 mb-1 block">{t('admin.priceEGP')}</label><input type="number" value={form.price} onChange={e => setForm(p => ({...p, price: e.target.value}))} className="input-dark w-full" required /></div>
                <div><label className="text-sm text-gray-700 dark:text-gray-400 mb-1 block">{t('admin.discountPrice')}</label><input type="number" value={form.discountPrice} onChange={e => setForm(p => ({...p, discountPrice: e.target.value}))} className="input-dark w-full" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between items-end mb-1">
                    <label className="text-sm text-gray-700 dark:text-gray-400 block">{t('admin.category')}</label>
                    <button type="button" onClick={() => setIsAddingNewCategory(!isAddingNewCategory)} className="text-xs text-primary hover:underline">
                      {isAddingNewCategory ? t('admin.selectExisting') : t('admin.newCategory')}
                    </button>
                  </div>
                  {isAddingNewCategory ? (
                    <input type="text" placeholder={t('admin.enterNewCategory')} value={form.newCategory} onChange={e => setForm(p => ({...p, newCategory: e.target.value}))} className="input-dark w-full" required />
                  ) : (
                    <select value={form.category} onChange={e => setForm(p => ({...p, category: e.target.value}))} className="input-dark w-full capitalize text-gray-900 dark:text-white cursor-pointer">
                      {cats.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  )}
                </div>
                <div><label className="text-sm text-gray-700 dark:text-gray-400 mb-1 block">{t('admin.stock')}</label><input type="number" value={form.stock} onChange={e => setForm(p => ({...p, stock: e.target.value}))} className="input-dark w-full" required /></div>
              </div>
              <div><label className="text-sm text-gray-700 dark:text-gray-400 mb-2 block">{t('admin.sizes')}</label>
                <div className="flex flex-wrap gap-2">{sizeOpts.map(s => <button key={s} type="button" onClick={() => toggleSize(s)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${form.sizes.includes(s) ? 'bg-primary text-white shadow-[0_0_10px_rgba(227,27,35,0.3)]' : 'bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-white/10 hover:border-primary/30'}`}>{s}</button>)}</div></div>
              <div><label className="text-sm text-gray-700 dark:text-gray-400 mb-2 block">{t('admin.colors')}</label>
                {form.colors.map((c, i) => (
                  <div key={i} className="flex gap-2 mb-2">
                    <input type="text" placeholder={t('admin.colorName')} value={c.name} onChange={e => updateColor(i, 'name', e.target.value)} className="input-dark flex-1" />
                    <input type="color" value={c.hex} onChange={e => updateColor(i, 'hex', e.target.value)} className="w-12 h-11 rounded-lg cursor-pointer bg-transparent border border-gray-300 dark:border-white/10" />
                  </div>
                ))}
                <button type="button" onClick={() => setForm(p => ({...p, colors: [...p.colors, { name: '', hex: '#ffffff' }]}))} className="text-xs text-primary hover:underline">{t('admin.addColor')}</button></div>
              <div className="flex items-center gap-3"><input type="checkbox" checked={form.featured} onChange={e => setForm(p => ({...p, featured: e.target.checked}))} className="w-5 h-5 rounded accent-primary cursor-pointer" /><label className="text-sm text-gray-700 dark:text-gray-400 cursor-pointer" onClick={() => setForm(p => ({...p, featured: !p.featured}))}>{t('admin.featuredProduct')}</label></div>
              <div><label className="text-sm text-gray-700 dark:text-gray-400 mb-1 block">{t('admin.images')}</label>
                <label className="flex items-center justify-center gap-2 w-full py-4 bg-gray-50 dark:bg-white/5 rounded-xl cursor-pointer hover:bg-gray-100 dark:hover:bg-white/10 transition-all border-2 border-dashed border-gray-300 dark:border-white/10 hover:border-primary/30">
                  <FiUpload className="w-5 h-5 text-gray-500" /><span className="text-sm text-gray-600 dark:text-gray-400">{files.length > 0 ? `${files.length} ${t('admin.filesSelected')}` : t('admin.uploadImages')}</span>
                  <input type="file" multiple accept="image/*" onChange={e => setFiles(Array.from(e.target.files))} className="hidden" /></label></div>
              <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-50">{submitting ? t('admin.saving') : editing ? t('admin.updateProduct') : t('admin.createProduct')}</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageProducts;
