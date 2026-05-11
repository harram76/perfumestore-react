import { useState } from 'react';

/* ─────────────────────────────────────────────
   Types
───────────────────────────────────────────── */
interface StockItem {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
}

const initialStock: StockItem[] = [
  { id: 1, name: 'Royal Oud',    category: 'Arabic',  price: 120, stock: 45, status: 'In Stock'    },
  { id: 2, name: 'Dauntless',    category: 'Western', price: 85,  stock: 8,  status: 'Low Stock'   },
  { id: 3, name: 'Dapper',       category: 'Western', price: 95,  stock: 30, status: 'In Stock'    },
  { id: 4, name: 'Floral Test',  category: 'Floral',  price: 75,  stock: 0,  status: 'Out of Stock'},
  { id: 5, name: 'Prime',        category: 'Arabic',  price: 110, stock: 22, status: 'In Stock'    },
  { id: 6, name: 'Belliza',      category: 'Floral',  price: 90,  stock: 5,  status: 'Low Stock'   },
  { id: 7, name: 'Moonlight',    category: 'Western', price: 80,  stock: 18, status: 'In Stock'    },
  { id: 8, name: 'Nashwa',       category: 'Arabic',  price: 130, stock: 12, status: 'In Stock'    },
  { id: 9, name: 'Rose Vanilla', category: 'Floral',  price: 70,  stock: 3,  status: 'Low Stock'   },
];

const EMPTY_FORM = { name: '', category: 'Arabic', price: '', stock: '' };

type ActiveView = 'overview' | 'view' | 'insert' | 'update' | 'delete';

/* ─────────────────────────────────────────────
   Helpers
───────────────────────────────────────────── */
function statusColor(s: string) {
  if (s === 'In Stock')    return '#27ae60';
  if (s === 'Low Stock')   return '#f39c12';
  return '#e74c3c';
}

function deriveStatus(qty: number): StockItem['status'] {
  if (qty <= 0)  return 'Out of Stock';
  if (qty <= 10) return 'Low Stock';
  return 'In Stock';
}

/* ─────────────────────────────────────────────
   Mini bar-chart (pure SVG, no library)
───────────────────────────────────────────── */
function StockBarChart({ data }: { data: StockItem[] }) {
  const max = Math.max(...data.map((d) => d.stock), 1);
  const W = 560, H = 180, barW = 36, gap = 20;
  const colors = ['#3498db','#2ecc71','#e67e22','#9b59b6','#e74c3c','#1abc9c','#f39c12','#2980b9','#e91e63'];

  return (
    <div className="db-chart-wrap">
      <h3 className="db-section-label">📊 Stock Levels — Bar Chart</h3>
      <div style={{ overflowX: 'auto' }}>
        <svg width={W} height={H + 50} style={{ display: 'block', margin: '0 auto' }}>
          {/* Y-axis grid lines */}
          {[0, 25, 50, 75, 100].map((pct) => {
            const y = H - (pct / 100) * H;
            return (
              <g key={pct}>
                <line x1={30} y1={y} x2={W - 10} y2={y} stroke="#eee" strokeWidth={1} />
                <text x={24} y={y + 4} fontSize={10} fill="#aaa" textAnchor="end">
                  {Math.round((pct / 100) * max)}
                </text>
              </g>
            );
          })}

          {/* Bars */}
          {data.map((item, i) => {
            const barH = Math.max((item.stock / max) * H, 2);
            const x = 40 + i * (barW + gap);
            const y = H - barH;
            return (
              <g key={item.id}>
                <rect x={x} y={y} width={barW} height={barH} fill={colors[i % colors.length]} rx={4} />
                <text x={x + barW / 2} y={y - 5} fontSize={10} fill="#555" textAnchor="middle">
                  {item.stock}
                </text>
                <text
                  x={x + barW / 2} y={H + 18}
                  fontSize={9} fill="#555" textAnchor="middle"
                  transform={`rotate(-30, ${x + barW / 2}, ${H + 18})`}
                >
                  {item.name.length > 8 ? item.name.slice(0, 8) + '…' : item.name}
                </text>
              </g>
            );
          })}

          {/* X axis */}
          <line x1={30} y1={H} x2={W - 10} y2={H} stroke="#ccc" strokeWidth={1} />
        </svg>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Mini donut chart (SVG)
───────────────────────────────────────────── */
function CategoryDonut({ data }: { data: StockItem[] }) {
  const cats = ['Arabic', 'Western', 'Floral'];
  const colors = ['#3498db', '#e67e22', '#e91e63'];
  const totals = cats.map((c) => data.filter((d) => d.category === c).reduce((s, d) => s + d.stock, 0));
  const grand = totals.reduce((a, b) => a + b, 0) || 1;

  const R = 55, cx = 80, cy = 70, stroke = 28;
  const circumference = 2 * Math.PI * R;
  let offset = 0;

  return (
    <div className="db-chart-wrap">
      <h3 className="db-section-label">🍩 Stock by Category</h3>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
        <svg width={160} height={140}>
          {totals.map((val, i) => {
            const dash = (val / grand) * circumference;
            const gap2 = circumference - dash;
            const el = (
              <circle
                key={i}
                cx={cx} cy={cy} r={R}
                fill="none"
                stroke={colors[i]}
                strokeWidth={stroke}
                strokeDasharray={`${dash} ${gap2}`}
                strokeDashoffset={-offset}
                style={{ transform: 'rotate(-90deg)', transformOrigin: `${cx}px ${cy}px` }}
              />
            );
            offset += dash;
            return el;
          })}
          <text x={cx} y={cy + 5} textAnchor="middle" fontSize={13} fontWeight="600" fill="#333">
            {grand}
          </text>
          <text x={cx} y={cy + 18} textAnchor="middle" fontSize={9} fill="#888">total</text>
        </svg>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {cats.map((c, i) => (
            <li key={c} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: colors[i], display: 'inline-block' }} />
              {c}: <strong>{totals[i]}</strong>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main Dashboard Component
───────────────────────────────────────────── */
export default function Dashboard() {
  const [stock, setStock]           = useState<StockItem[]>(initialStock);
  const [activeView, setActiveView] = useState<ActiveView>('overview');
  const [form, setForm]             = useState(EMPTY_FORM);
  const [editItem, setEditItem]     = useState<StockItem | null>(null);
  const [deleteId, setDeleteId]     = useState<number | null>(null);
  const [toast, setToast]           = useState('');

  /* ── toast helper ── */
  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  /* ── stat cards data ── */
  const totalProducts  = stock.length;
  const totalUnits     = stock.reduce((s, i) => s + i.stock, 0);
  const lowStockCount  = stock.filter((i) => i.status === 'Low Stock').length;
  const outOfStock     = stock.filter((i) => i.status === 'Out of Stock').length;

  /* ── INSERT ── */
  const handleInsert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.stock) return;
    const qty = parseInt(form.stock);
    const newItem: StockItem = {
      id: Date.now(),
      name: form.name,
      category: form.category as StockItem['category'],
      price: parseFloat(form.price),
      stock: qty,
      status: deriveStatus(qty),
    };
    setStock((prev) => [...prev, newItem]);
    setForm(EMPTY_FORM);
    showToast(`✅ "${newItem.name}" added to stock.`);
  };

  /* ── UPDATE ── */
  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editItem) return;
    const qty = editItem.stock;
    setStock((prev) =>
      prev.map((item) =>
        item.id === editItem.id ? { ...editItem, status: deriveStatus(qty) } : item
      )
    );
    setEditItem(null);
    showToast(`✅ "${editItem.name}" updated successfully.`);
  };

  /* ── DELETE ── */
  const confirmDelete = () => {
    if (deleteId === null) return;
    const name = stock.find((i) => i.id === deleteId)?.name;
    setStock((prev) => prev.filter((i) => i.id !== deleteId));
    setDeleteId(null);
    showToast(`🗑️ "${name}" removed from stock.`);
  };

  /* ── nav helper ── */
  const go = (v: ActiveView) => {
    setActiveView(v);
    setEditItem(null);
    setDeleteId(null);
  };

  /* ════════════════════════════════════════════
     RENDER
  ════════════════════════════════════════════ */
  return (
    <div className="db-root">

      {/* ── Toast ── */}
      {toast && <div className="db-toast">{toast}</div>}

      {/* ── Page title ── */}
      <h1 className="page-title">Admin Dashboard</h1>

      {/* ── Stat cards ── */}
      <div className="db-stats-row">
        <div className="db-stat-card" style={{ borderTop: '4px solid #3498db' }}>
          <span className="db-stat-icon">📦</span>
          <div>
            <p className="db-stat-num">{totalProducts}</p>
            <p className="db-stat-label">Total Products</p>
          </div>
        </div>
        <div className="db-stat-card" style={{ borderTop: '4px solid #27ae60' }}>
          <span className="db-stat-icon">🏷️</span>
          <div>
            <p className="db-stat-num">{totalUnits}</p>
            <p className="db-stat-label">Total Units</p>
          </div>
        </div>
        <div className="db-stat-card" style={{ borderTop: '4px solid #f39c12' }}>
          <span className="db-stat-icon">⚠️</span>
          <div>
            <p className="db-stat-num">{lowStockCount}</p>
            <p className="db-stat-label">Low Stock</p>
          </div>
        </div>
        <div className="db-stat-card" style={{ borderTop: '4px solid #e74c3c' }}>
          <span className="db-stat-icon">❌</span>
          <div>
            <p className="db-stat-num">{outOfStock}</p>
            <p className="db-stat-label">Out of Stock</p>
          </div>
        </div>
      </div>

      {/* ── Action cards (big buttons) ── */}
      <div className="db-action-row">
        <button className={`db-action-card db-action-blue  ${activeView === 'view'   ? 'db-action-active' : ''}`} onClick={() => go('view')}>
          <span className="db-action-icon">👁️</span>
          <span className="db-action-title">View All Stock</span>
          <span className="db-action-sub">Browse full inventory</span>
        </button>
        <button className={`db-action-card db-action-green ${activeView === 'insert' ? 'db-action-active' : ''}`} onClick={() => go('insert')}>
          <span className="db-action-icon">➕</span>
          <span className="db-action-title">Insert New Stock</span>
          <span className="db-action-sub">Add a new product</span>
        </button>
        <button className={`db-action-card db-action-orange ${activeView === 'update' ? 'db-action-active' : ''}`} onClick={() => go('update')}>
          <span className="db-action-icon">✏️</span>
          <span className="db-action-title">Update Stock</span>
          <span className="db-action-sub">Edit existing records</span>
        </button>
        <button className={`db-action-card db-action-red  ${activeView === 'delete' ? 'db-action-active' : ''}`} onClick={() => go('delete')}>
          <span className="db-action-icon">🗑️</span>
          <span className="db-action-title">Delete Stock</span>
          <span className="db-action-sub">Remove a product</span>
        </button>
      </div>

      {/* ══════════════════════════════════════
          PANELS
      ══════════════════════════════════════ */}

      {/* ── OVERVIEW (charts + recent) ── */}
      {activeView === 'overview' && (
        <div className="db-panel">
          <div className="db-charts-row">
            <StockBarChart data={stock} />
            <CategoryDonut data={stock} />
          </div>

          {/* Recent activity */}
          <h3 className="db-section-label" style={{ marginTop: '28px' }}>🕒 Recent Stock Activity</h3>
          <div className="db-activity-list">
            {stock.slice(-5).reverse().map((item) => (
              <div key={item.id} className="db-activity-item">
                <span className="db-activity-dot" style={{ background: statusColor(item.status) }} />
                <span className="db-activity-text">
                  <strong>{item.name}</strong> — {item.stock} units &nbsp;
                  <span className="db-badge" style={{ background: statusColor(item.status) }}>{item.status}</span>
                </span>
              </div>
            ))}
          </div>

          {/* Quick links */}
          <h3 className="db-section-label" style={{ marginTop: '28px' }}>🔗 Quick Links</h3>
          <div className="db-quick-links">
            <a href="/products" className="db-quick-link db-ql-blue">🛍️ Products Page</a>
            <a href="/contact"  className="db-quick-link db-ql-green">📧 Contact</a>
            <a href="/about"    className="db-quick-link db-ql-purple">ℹ️ About Us</a>
            <a href="/login"    className="db-quick-link db-ql-dark">🔐 Login</a>
          </div>
        </div>
      )}

      {/* ── VIEW ALL STOCK ── */}
      {activeView === 'view' && (
        <div className="db-panel">
          <div className="db-panel-header">
            <h2>📋 All Stock Records</h2>
            <button className="db-back-btn" onClick={() => go('overview')}>← Back</button>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="db-table">
              <thead>
                <tr>
                  <th>#</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th>
                </tr>
              </thead>
              <tbody>
                {stock.map((item, i) => (
                  <tr key={item.id}>
                    <td>{i + 1}</td>
                    <td><strong>{item.name}</strong></td>
                    <td>{item.category}</td>
                    <td>${item.price}</td>
                    <td>{item.stock}</td>
                    <td>
                      <span className="db-badge" style={{ background: statusColor(item.status) }}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── INSERT NEW STOCK ── */}
      {activeView === 'insert' && (
        <div className="db-panel">
          <div className="db-panel-header">
            <h2>➕ Insert New Stock</h2>
            <button className="db-back-btn" onClick={() => go('overview')}>← Back</button>
          </div>
          <form className="db-form" onSubmit={handleInsert}>
            <div className="db-form-grid">
              <div className="db-field">
                <label>Product Name</label>
                <input type="text" placeholder="e.g. Oud Royale" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div className="db-field">
                <label>Category</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  <option>Arabic</option>
                  <option>Western</option>
                  <option>Floral</option>
                </select>
              </div>
              <div className="db-field">
                <label>Price ($)</label>
                <input type="number" placeholder="e.g. 99" min="1" value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })} required />
              </div>
              <div className="db-field">
                <label>Stock Quantity</label>
                <input type="number" placeholder="e.g. 50" min="0" value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })} required />
              </div>
            </div>
            <button type="submit" className="db-submit-btn db-btn-green">➕ Add to Stock</button>
          </form>
        </div>
      )}

      {/* ── UPDATE STOCK ── */}
      {activeView === 'update' && (
        <div className="db-panel">
          <div className="db-panel-header">
            <h2>✏️ Update Stock</h2>
            <button className="db-back-btn" onClick={() => go('overview')}>← Back</button>
          </div>

          {!editItem ? (
            <div style={{ overflowX: 'auto' }}>
              <table className="db-table">
                <thead>
                  <tr><th>#</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Action</th></tr>
                </thead>
                <tbody>
                  {stock.map((item, i) => (
                    <tr key={item.id}>
                      <td>{i + 1}</td>
                      <td><strong>{item.name}</strong></td>
                      <td>{item.category}</td>
                      <td>${item.price}</td>
                      <td>{item.stock}</td>
                      <td>
                        <button className="db-edit-btn" onClick={() => setEditItem({ ...item })}>Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <form className="db-form" onSubmit={handleUpdate}>
              <h3 style={{ marginBottom: '16px', color: '#555' }}>Editing: <strong>{editItem.name}</strong></h3>
              <div className="db-form-grid">
                <div className="db-field">
                  <label>Product Name</label>
                  <input type="text" value={editItem.name}
                    onChange={(e) => setEditItem({ ...editItem, name: e.target.value })} required />
                </div>
                <div className="db-field">
                  <label>Category</label>
                  <select value={editItem.category}
                    onChange={(e) => setEditItem({ ...editItem, category: e.target.value as StockItem['category'] })}>
                    <option>Arabic</option>
                    <option>Western</option>
                    <option>Floral</option>
                  </select>
                </div>
                <div className="db-field">
                  <label>Price ($)</label>
                  <input type="number" min="1" value={editItem.price}
                    onChange={(e) => setEditItem({ ...editItem, price: parseFloat(e.target.value) })} required />
                </div>
                <div className="db-field">
                  <label>Stock Quantity</label>
                  <input type="number" min="0" value={editItem.stock}
                    onChange={(e) => setEditItem({ ...editItem, stock: parseInt(e.target.value) })} required />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button type="submit" className="db-submit-btn db-btn-orange">💾 Save Changes</button>
                <button type="button" className="db-submit-btn db-btn-grey" onClick={() => setEditItem(null)}>Cancel</button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* ── DELETE STOCK ── */}
      {activeView === 'delete' && (
        <div className="db-panel">
          <div className="db-panel-header">
            <h2>🗑️ Delete Stock</h2>
            <button className="db-back-btn" onClick={() => go('overview')}>← Back</button>
          </div>

          {/* Confirm dialog */}
          {deleteId !== null && (
            <div className="db-confirm-box">
              <p>Are you sure you want to delete <strong>{stock.find((i) => i.id === deleteId)?.name}</strong>?</p>
              <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                <button className="db-submit-btn db-btn-red" onClick={confirmDelete}>Yes, Delete</button>
                <button className="db-submit-btn db-btn-grey" onClick={() => setDeleteId(null)}>Cancel</button>
              </div>
            </div>
          )}

          <div style={{ overflowX: 'auto' }}>
            <table className="db-table">
              <thead>
                <tr><th>#</th><th>Name</th><th>Category</th><th>Stock</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                {stock.map((item, i) => (
                  <tr key={item.id} style={{ opacity: deleteId === item.id ? 0.4 : 1 }}>
                    <td>{i + 1}</td>
                    <td><strong>{item.name}</strong></td>
                    <td>{item.category}</td>
                    <td>{item.stock}</td>
                    <td>
                      <span className="db-badge" style={{ background: statusColor(item.status) }}>
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <button className="db-delete-btn" onClick={() => setDeleteId(item.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
