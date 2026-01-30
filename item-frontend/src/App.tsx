import { useState, useEffect } from "react";
import axios from "axios";
import { Plus, Trash2, Edit2, ChevronLeft, ChevronRight } from "lucide-react";

// The URL of your Next.js API
const API_URL = "http://localhost:3000/api/items";

export default function App() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [formData, setFormData] = useState({ itemName: "", itemCategory: "", itemPrice: "", status: "available" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { fetchItems(); }, [page]);

  const fetchItems = async () => {
    try {
      const { data } = await axios.get(`${API_URL}?page=${page}`);
      setItems(data.items);
      setTotalPages(data.totalPages);
    } catch (err) { console.error("Fetch error", err); }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, formData);
      } else {
        await axios.post(API_URL, formData);
      }
      setFormData({ itemName: "", itemCategory: "", itemPrice: "", status: "available" });
      setEditingId(null);
      fetchItems();
    } catch (err) { console.error("Submit error", err); }
  };

  const deleteItem = async (id: string) => {
    if (confirm("Delete this item?")) {
      await axios.delete(`${API_URL}/${id}`);
      fetchItems();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-10 font-sans text-gray-900">
      <div className="max-w-5xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-indigo-700">Item Inventory</h1>
        </header>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border mb-10 grid grid-cols-1 md:grid-cols-4 gap-4">
          <input className="border p-2 rounded" placeholder="Item Name" required value={formData.itemName} onChange={e => setFormData({...formData, itemName: e.target.value})} />
          <input className="border p-2 rounded" placeholder="Category" required value={formData.itemCategory} onChange={e => setFormData({...formData, itemCategory: e.target.value})} />
          <input className="border p-2 rounded" type="number" placeholder="Price" required value={formData.itemPrice} onChange={e => setFormData({...formData, itemPrice: e.target.value})} />
          <select className="border p-2 rounded" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
            <option value="available">Available</option>
            <option value="out of stock">Out of Stock</option>
          </select>
          <button className="md:col-span-4 bg-indigo-600 text-white p-2 rounded-lg flex items-center justify-center gap-2 hover:bg-indigo-700 transition">
            {editingId ? <><Edit2 size={18}/> Update</> : <><Plus size={18}/> Add Item</>}
          </button>
        </form>

        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="p-4">Item Name</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item: any) => (
                <tr key={item._id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="p-4 font-medium">{item.itemName}</td>
                  <td className="p-4">{item.itemCategory}</td>
                  <td className="p-4">${item.itemPrice}</td>
                  <td className="p-4 text-sm"><span className={`px-2 py-1 rounded-full ${item.status === 'available' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{item.status}</span></td>
                  <td className="p-4 flex gap-3">
                    <button onClick={() => {setEditingId(item._id); setFormData(item);}} className="text-indigo-600 hover:text-indigo-800"><Edit2 size={18}/></button>
                    <button onClick={() => deleteItem(item._id)} className="text-red-500 hover:text-red-700"><Trash2 size={18}/></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-4 mt-8">
          <button disabled={page === 1} onClick={() => setPage(page - 1)} className="p-2 border rounded-full hover:bg-white disabled:opacity-30"><ChevronLeft/></button>
          <span className="font-medium">Page {page} of {totalPages}</span>
          <button disabled={page === totalPages} onClick={() => setPage(page + 1)} className="p-2 border rounded-full hover:bg-white disabled:opacity-30"><ChevronRight/></button>
        </div>
      </div>
    </div>
  );
}