import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import adminRoomService from '../../services/adminRoomService';
import RoomForm from '../components/RoomForm';
import Loader from '../../components/Loader';
import ErrorState from '../../components/ErrorState';
import { useToast } from '../../context/ToastContext';

export default function EditRoom() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [form, setForm] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(false);

  // ── Load room data on mount ────────────────────────────────────────────────
  useEffect(() => {
    const loadRoom = async () => {
      try {
        const { data: rooms } = await adminRoomService.getAll();
        const room = rooms.find((r) => r._id === id);

        if (!room) {
          setNotFound(true);
          return;
        }

        setForm({
          name: room.name ?? '',
          type: room.type ?? 'Standard',
          price: room.price ?? '',
          capacity: room.capacity ?? 2,
          size: room.size ?? '',
          beds: room.beds ?? '',
          view: room.view ?? '',
          description: room.description ?? '',
          amenities: Array.isArray(room.amenities)
            ? room.amenities.join(', ')
            : (room.amenities ?? ''),
          image: room.image ?? '',
        });
      } catch (error) {
        const message =
          error?.response?.data?.message || 'Failed to load room data.';
        showToast(message, 'error');
        setNotFound(true);
      }
    };

    loadRoom();
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Submit (PUT) ───────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        name: form.name,
        type: form.type,
        price: Number(form.price),
        capacity: Number(form.capacity),
        image: form.image,
        description: form.description,
      };

      await adminRoomService.update(id, payload);
      showToast(`"${form.name}" was updated successfully.`, 'success');
      navigate('/admin/rooms');
    } catch (error) {
      const message =
        error?.response?.data?.message || 'Failed to update room. Please try again.';
      showToast(message, 'error');
    } finally {
      setLoading(false);
    }
  };

  if (notFound) {
    return (
      <ErrorState
        title="Room not found"
        message="This room may have already been removed."
        onRetry={() => navigate('/admin/rooms')}
      />
    );
  }

  if (!form) return <Loader label="Loading Room" />;

  return (
    <div className="max-w-3xl">
      <p className="text-sm text-ink-700 mb-6">Update the details for this room.</p>
      <RoomForm
        form={form}
        setForm={setForm}
        onSubmit={handleSubmit}
        submitLabel={loading ? 'Saving…' : 'Save Changes'}
        disabled={loading}
      />
    </div>
  );
}
