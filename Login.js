@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: 'Inter', sans-serif;
  background: #f1f5f9;
  color: #1e293b;
  min-height: 100vh;
}

/* Layout */
.layout { display: flex; min-height: 100vh; }

/* Sidebar */
.sidebar {
  width: 240px;
  min-width: 240px;
  background: #1e293b;
  display: flex;
  flex-direction: column;
  padding: 0;
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
}
.sidebar-header {
  padding: 24px 20px 16px;
  border-bottom: 1px solid #334155;
}
.sidebar-header h2 { color: #fff; font-size: 1.2rem; font-weight: 700; margin-bottom: 6px; }
.user-info { color: #94a3b8; font-size: 0.8rem; margin-bottom: 2px; }
.user-role {
  display: inline-block;
  background: #4f46e5;
  color: #fff;
  font-size: 0.65rem;
  padding: 2px 8px;
  border-radius: 10px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.sidebar nav { flex: 1; padding: 8px 0; }
.nav-item {
  display: block;
  padding: 9px 20px;
  color: #94a3b8;
  text-decoration: none;
  font-size: 0.82rem;
  font-weight: 500;
  transition: all 0.15s;
  border-left: 3px solid transparent;
}
.nav-item:hover { background: #334155; color: #e2e8f0; }
.nav-item.active { background: #334155; color: #818cf8; border-left-color: #818cf8; }
.logout-btn {
  margin: 12px 16px;
  padding: 9px 16px;
  background: #dc2626;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.82rem;
  font-weight: 500;
  width: calc(100% - 32px);
  transition: background 0.15s;
}
.logout-btn:hover { background: #b91c1c; }

/* Main content */
.main-content { flex: 1; padding: 28px; overflow-x: auto; }

/* Page */
.page { max-width: 1200px; }
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}
.page-title { font-size: 1.5rem; font-weight: 700; color: #1e293b; }
.page-subtitle { color: #64748b; font-size: 0.85rem; margin-top: 2px; }

/* Toolbar */
.toolbar { display: flex; gap: 10px; margin-bottom: 16px; }
.search-input {
  flex: 1;
  max-width: 320px;
  padding: 8px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.875rem;
  background: white;
  outline: none;
  transition: border-color 0.15s;
}
.search-input:focus { border-color: #4f46e5; }

/* Buttons */
.btn-primary {
  background: #4f46e5;
  color: white;
  border: none;
  padding: 9px 18px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
  transition: background 0.15s;
  white-space: nowrap;
}
.btn-primary:hover { background: #4338ca; }
.btn-primary:disabled { background: #a5b4fc; cursor: not-allowed; }
.btn-secondary {
  background: white;
  color: #475569;
  border: 1px solid #e2e8f0;
  padding: 9px 18px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
  transition: all 0.15s;
}
.btn-secondary:hover { background: #f8fafc; border-color: #cbd5e1; }
.btn-edit { background: none; border: none; cursor: pointer; font-size: 1.1rem; padding: 4px 6px; border-radius: 6px; transition: background 0.1s; }
.btn-edit:hover { background: #eff6ff; }
.btn-delete { background: none; border: none; cursor: pointer; font-size: 1.1rem; padding: 4px 6px; border-radius: 6px; transition: background 0.1s; }
.btn-delete:hover { background: #fef2f2; }
.btn-delete-confirm {
  background: #ef4444;
  color: white;
  border: none;
  padding: 9px 18px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
}
.btn-delete-confirm:hover { background: #dc2626; }
.full-width { width: 100%; }

/* Table */
.table-container {
  background: white;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  overflow-x: auto;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}
.data-table { width: 100%; border-collapse: collapse; font-size: 0.84rem; }
.data-table th {
  background: #f8fafc;
  padding: 11px 14px;
  text-align: left;
  font-weight: 600;
  color: #475569;
  border-bottom: 1px solid #e2e8f0;
  white-space: nowrap;
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}
.data-table td {
  padding: 11px 14px;
  border-bottom: 1px solid #f1f5f9;
  color: #374151;
  vertical-align: middle;
}
.data-table tr:last-child td { border-bottom: none; }
.data-table tr:hover td { background: #f8fafc; }
.row-num { color: #94a3b8; font-size: 0.78rem; }
.actions { display: flex; gap: 4px; }
.empty-row { text-align: center; color: #94a3b8; padding: 40px; }

/* Badge */
.badge {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 20px;
  color: white;
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

/* Modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}
.modal {
  background: white;
  border-radius: 16px;
  width: 100%;
  max-width: 560px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 60px rgba(0,0,0,0.2);
}
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #f1f5f9;
  position: sticky;
  top: 0;
  background: white;
  z-index: 1;
}
.modal-header h3 { font-size: 1.05rem; font-weight: 600; }
.modal-close { background: none; border: none; font-size: 1.2rem; cursor: pointer; color: #64748b; padding: 4px; border-radius: 6px; }
.modal-close:hover { background: #f1f5f9; }
.modal-body { padding: 24px; }

/* Form */
.form-group { margin-bottom: 16px; }
.form-group label {
  display: block;
  font-size: 0.82rem;
  font-weight: 500;
  color: #374151;
  margin-bottom: 5px;
}
.required { color: #ef4444; margin-left: 2px; }
.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 9px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.875rem;
  font-family: inherit;
  outline: none;
  transition: border-color 0.15s;
  background: white;
  color: #1e293b;
}
.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus { border-color: #4f46e5; box-shadow: 0 0 0 3px rgba(79,70,229,0.1); }
.form-group textarea { resize: vertical; }
.form-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid #f1f5f9;
}

/* Login */
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
  padding: 20px;
}
.login-card {
  background: white;
  border-radius: 20px;
  padding: 40px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
  text-align: center;
}
.login-logo { font-size: 3rem; margin-bottom: 8px; }
.login-card h1 { font-size: 1.6rem; font-weight: 700; color: #1e293b; margin-bottom: 4px; }
.login-card > p { color: #64748b; font-size: 0.9rem; margin-bottom: 28px; }
.login-card form { text-align: left; }
.login-hint { margin-top: 16px; font-size: 0.78rem; color: #94a3b8; }

/* Dashboard */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
  margin-bottom: 28px;
}
.stat-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}
.stat-icon { font-size: 2rem; }
.stat-value { font-size: 1.6rem; font-weight: 700; }
.stat-label { font-size: 0.78rem; color: #64748b; margin-top: 2px; font-weight: 500; }
.dashboard-info {
  background: white;
  border-radius: 12px;
  padding: 20px 24px;
  border: 1px solid #e2e8f0;
}
.dashboard-info h3 { margin-bottom: 8px; font-size: 1rem; }
.dashboard-info p { color: #64748b; font-size: 0.9rem; line-height: 1.6; }

/* Loading */
.loading { text-align: center; padding: 60px; color: #94a3b8; font-size: 1rem; }

/* Scrollbar */
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
