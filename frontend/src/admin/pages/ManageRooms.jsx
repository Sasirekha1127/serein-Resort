import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Pencil, Trash2, Plus, BedDouble } from 'lucide-react';
import adminRoomService from '../../services/adminRoomService';
import { formatCurrency } from '../../utils/formatters';
import Button from '../../components/Button';
import Modal from '../../components/Modal';
import EmptyState from '../../components/EmptyState';
import { useToast } from '../../context/ToastContext';

export default function ManageRooms() {
  const { showToast } = useToast();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [target, setTarget] = useState(null);      // room pending delete
  const [deleting, setDeleting] = useState(false); // delete in-flight

  // ── Fetch all rooms ────────────────────────────────────────────────────────
  const fetchRooms = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await adminRoomService.getAll();
      setRooms(data);
    } catch (error) {
      const message =
        error?.response?.data?.message || 'Failed to load rooms. Please refresh.';
      showToast(message, 'error');
    } finally {
      setLoading(false);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    fetchRooms();
  }, [fetchRooms]);

  // ── Delete handler ─────────────────────────────────────────────────────────
  const handleDelete = async () => {
    setDeleting(true);
    try {
      await adminRoomService.remove(target._id);
      showToast(`"${target.name}" was removed.`, 'success');
      setTarget(null);
      // Refresh list without page reload
      await fetchRooms();
    } catch (error) {
      const message =
        error?.response?.data?.message || 'Failed to delete room.';
      showToast(message, 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
        <p className="text-sm text-ink-700">
          {loading ? 'Loading…' : `${rooms.length} rooms in your inventory`}
        </p>
        <Link to="/admin/rooms/add">
          <Button icon={Plus} size="sm">Add Room</Button>
        </Link>
      </div>

      {loading ? (
        /* Loading skeleton */
        <div className="rounded-3xl border border-ink-900/8 bg-ivory-50 shadow-card p-8 text-center text-sm text-ink-700">
          Loading rooms…
        </div>
      ) : rooms.length === 0 ? (
        <EmptyState icon={BedDouble} title="No rooms yet" message="Add your first room to get started." />
      ) : (
        <div className="rounded-3xl border border-ink-900/8 bg-ivory-50 shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-ink-700/50 border-b border-ink-900/8">
                  <th className="px-6 py-4 font-medium">Room</th>
                  <th className="px-6 py-4 font-medium">Type</th>
                  <th className="px-6 py-4 font-medium">Price / Night</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((room, i) => (
                  <motion.tr
                    key={room._id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: i * 0.04 }}
                    className="border-b border-ink-900/6 last:border-0 hover:bg-ivory-100/60"
                  >
                    {/* Room name + image */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={room.image}
                          alt={room.name}
                          className="h-11 w-11 rounded-xl object-cover bg-ink-900/5"
                          onError={(e) => { e.target.style.display = 'none'; }}
                        />
                        <span className="font-medium text-ink-950">{room.name}</span>
                      </div>
                    </td>

                    {/* Type */}
                    <td className="px-6 py-4 text-ink-700/70">{room.type}</td>

                    {/* Price */}
                    <td className="px-6 py-4 text-ink-950 font-medium">
                      {formatCurrency(room.price)}
                    </td>

                    {/* Active / Inactive badge */}
                    <td className="px-6 py-4">
                      <span
                        className={`text-[11px] font-semibold uppercase px-2.5 py-1 rounded-full border ${room.isActive
                          ? 'bg-ink-800/10 text-ink-800 border-ink-800/20'
                          : 'bg-clay-500/10 text-clay-600 border-clay-500/30'
                          }`}
                      >
                        {room.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <Link
                          to={`/admin/rooms/edit/${room._id}`}
                          className="h-9 w-9 rounded-full border border-ink-900/12 flex items-center justify-center text-ink-800 hover:bg-ink-900 hover:text-ivory-50 transition-colors"
                        >
                          <Pencil size={15} />
                        </Link>
                        <button
                          onClick={() => setTarget(room)}
                          className="h-9 w-9 rounded-full border border-clay-500/25 flex items-center justify-center text-clay-600 hover:bg-clay-500 hover:text-ivory-50 transition-colors"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete confirmation modal */}
      <Modal
        open={!!target}
        onClose={() => setTarget(null)}
        title={`Delete "${target?.name}"?`}
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setTarget(null)} disabled={deleting}>
              Cancel
            </Button>
            <Button variant="danger" size="sm" onClick={handleDelete} disabled={deleting}>
              {deleting ? 'Deleting…' : 'Delete Room'}
            </Button>
          </>
        }
      >
        This will permanently remove the room from your inventory. This action cannot be undone.
      </Modal>
    </div>
  );
}
