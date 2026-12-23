import { useCallback, useEffect, useMemo, useState } from 'react';
import { collection, getDocs, onSnapshot, orderBy, query } from 'firebase/firestore';
import { db, FIREBASE_CONFIG } from '../lib/firebase';

function formatTimestamp(ts) {
  if (!ts) return 'Just now';
  const date = typeof ts.toDate === 'function' ? ts.toDate() : new Date(ts);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function toWaNumber(raw) {
  return String(raw || '').replace(/[^\d]/g, '');
}

export default function AdminPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [seatFilter, setSeatFilter] = useState('all');

  const fetchManually = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const q = query(collection(db, 'registrations'), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      setRows(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch (err) {
      // Fallback if some docs lack createdAt index or field
      try {
        const snap = await getDocs(collection(db, 'registrations'));
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        list.sort((a, b) => {
          const ta = a.createdAt?.toMillis?.() || 0;
          const tb = b.createdAt?.toMillis?.() || 0;
          return tb - ta;
        });
        setRows(list);
      } catch (innerErr) {
        setError(innerErr.message || 'Unable to load registrations from Firestore.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const colRef = collection(db, 'registrations');
    const unsub = onSnapshot(
      colRef,
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        list.sort((a, b) => {
          const ta = a.createdAt?.toMillis?.() || 0;
          const tb = b.createdAt?.toMillis?.() || 0;
          return tb - ta;
        });
        setRows(list);
        setLoading(false);
        setError('');
      },
      (err) => {
        setError(err.message || 'Firestore listener error.');
        setLoading(false);
      }
    );
    return () => unsub();
  }, []);

  const filteredRows = useMemo(() => {
    const term = search.trim().toLowerCase();
    return rows.filter((row) => {
      const matchesSeat =
        seatFilter === 'all' ||
        (seatFilter === '1' && Number(row.spots) === 1) ||
        (seatFilter === '2+' && Number(row.spots) >= 2);
      if (!matchesSeat) return false;
      if (!term) return true;
      return (
        String(row.fullName || '').toLowerCase().includes(term) ||
        String(row.whatsapp || '').toLowerCase().includes(term) ||
        String(row.email || '').toLowerCase().includes(term)
      );
    });
  }, [rows, search, seatFilter]);

  const stats = useMemo(() => {
    const totalRegistrations = rows.length;
    const totalSeats = rows.reduce((sum, r) => sum + (Number(r.spots) || 0), 0);
    const totalValue = rows.reduce((sum, r) => sum + (Number(r.totalAmount) || 0), 0);
    const latest = rows[0]?.createdAt ? formatTimestamp(rows[0].createdAt) : 'No entries yet';
    return { totalRegistrations, totalSeats, totalValue, latest };
  }, [rows]);

  const exportCsv = () => {
    const headers = [
      'ID',
      'Full Name',
      'WhatsApp',
      'Email',
      'Seats',
      'Price Per Seat',
      'Total Amount',
      'Status',
      'Quiz Badge',
      'Submitted At',
    ];
    const escapeCsv = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const lines = [
      headers.join(','),
      ...filteredRows.map((r) =>
        [
          r.id,
          r.fullName,
          r.whatsapp,
          r.email,
          r.spots,
          r.pricePerSeat,
          r.totalAmount,
          r.status,
          r.quizBadge || '',
          formatTimestamp(r.createdAt),
        ]
          .map(escapeCsv)
          .join(',')
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `viraam-registrations-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="adm">
      <header className="adm__header">
        <div>
          <div className="adm__brand">
            <span className="adm__orb" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 12 12" fill="none">
                <line x1="4" y1="2" x2="4" y2="10" stroke="#171015" strokeWidth="1.6" strokeLinecap="round" />
                <line x1="8" y1="2" x2="8" y2="10" stroke="#FF1486" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </span>
            <span className="adm__wordmark">VIRAAM<sup style={{ fontSize: '0.52em', color: '#DB0A6F', marginLeft: 1 }}>™</sup></span>
            <span className="adm__badge mono">ADMIN · LIVE LEADS</span>
          </div>
          <h1 className="adm__title">Checkout &amp; Razorpay Visitors</h1>
          <p className="adm__sub mono">
            PROJECT: {FIREBASE_CONFIG.projectId} · COLLECTION: REGISTRATIONS
          </p>
        </div>

        <div className="adm__actions">
          <button type="button" className="adm-btn adm-btn--ghost" onClick={fetchManually}>
            ↻ Refresh
          </button>
          <button
            type="button"
            className="adm-btn adm-btn--neon"
            onClick={exportCsv}
            disabled={!filteredRows.length}
          >
            Export CSV ({filteredRows.length})
          </button>
        </div>
      </header>

      <section className="adm__kpis" aria-label="Summary metrics">
        <div className="kpi-card">
          <span className="kpi-card__label mono">TOTAL SUBMISSIONS</span>
          <strong className="kpi-card__val">{stats.totalRegistrations}</strong>
        </div>
        <div className="kpi-card">
          <span className="kpi-card__label mono">TOTAL SEATS REQUESTED</span>
          <strong className="kpi-card__val">{stats.totalSeats}</strong>
        </div>
        <div className="kpi-card kpi-card--highlight">
          <span className="kpi-card__label mono">CHECKOUT VALUE</span>
          <strong className="kpi-card__val">₹{stats.totalValue.toLocaleString('en-IN')}</strong>
        </div>
        <div className="kpi-card">
          <span className="kpi-card__label mono">LATEST SUBMISSION</span>
          <strong className="kpi-card__val kpi-card__val--sm">{stats.latest}</strong>
        </div>
      </section>

      <section className="adm__toolbar">
        <input
          type="search"
          className="adm-search"
          placeholder="Search by name, WhatsApp, or email…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search registrations"
        />

        <div className="adm-filters" role="group" aria-label="Filter by seat count">
          {['all', '1', '2+'].map((f) => (
            <button
              key={f}
              type="button"
              className={`adm-pill ${seatFilter === f ? 'is-active' : ''}`}
              onClick={() => setSeatFilter(f)}
            >
              {f === 'all' ? 'All seats' : f === '1' ? '1 seat' : '2+ seats'}
            </button>
          ))}
        </div>
      </section>

      {error && (
        <div className="adm-error" role="alert">
          <strong>Firestore Notice:</strong> {error}
        </div>
      )}

      <section className="adm-table-wrap">
        {loading ? (
          <div className="adm-empty">Loading registrations from Firestore…</div>
        ) : filteredRows.length === 0 ? (
          <div className="adm-empty">
            No registrations found{search ? ` matching “${search}”` : ' yet'}. When someone submits
            the reservation form toward Razorpay, their record will appear here live.
          </div>
        ) : (
          <table className="adm-table">
            <thead>
              <tr className="mono">
                <th>#</th>
                <th>Guest Name</th>
                <th>WhatsApp</th>
                <th>Email</th>
                <th>Seats</th>
                <th>Total</th>
                <th>Status</th>
                <th>Quiz Match</th>
                <th>Submitted</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row, idx) => {
                const waDigits = toWaNumber(row.whatsapp);
                return (
                  <tr key={row.id}>
                    <td className="mono adm-idx">{String(idx + 1).padStart(2, '0')}</td>
                    <td className="adm-name">{row.fullName}</td>
                    <td>
                      <a
                        className="adm-link"
                        href={`https://wa.me/${waDigits}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {row.whatsapp}
                      </a>
                    </td>
                    <td>
                      <a className="adm-link" href={`mailto:${row.email}`}>
                        {row.email}
                      </a>
                    </td>
                    <td>
                      <span className="adm-seat-badge">{row.spots}</span>
                    </td>
                    <td className="adm-amt">₹{Number(row.totalAmount || 0).toLocaleString('en-IN')}</td>
                    <td>
                      <span className="adm-status mono">{row.status || 'pending'}</span>
                    </td>
                    <td className="adm-quiz">{row.quizBadge || '—'}</td>
                    <td className="adm-date mono">{formatTimestamp(row.createdAt)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
