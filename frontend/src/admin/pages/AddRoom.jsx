import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RoomForm from '../components/RoomForm';
import { useToast } from '../../context/ToastContext';
import adminRoomService from '../../services/adminRoomService';

const EMPTY_ROOM = {
  name: '', type: 'Standard', price: '', capacity: 2,
  size: '', beds: '', view: '', description: '', amenities: '', image: '',
};

export default function AddRoom() {
  const [form, setForm] = useState(EMPTY_ROOM);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Build the payload that matches the Room model
      const payload = {
        name: form.name,
        type: form.type,
        price: Number(form.price),
        capacity: Number(form.capacity),
        image: form.image,
        description: form.description,
      };

      await adminRoomService.create(payload);
      showToast(`"${form.name}" was added to your inventory.`, 'success');
      navigate('/admin/rooms');
    } catch (error) {
      const message =
        error?.response?.data?.message || 'Failed to add room. Please try again.';
      showToast(message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl">
      <p className="text-sm text-ink-700 mb-6">
        Fill in the details below to add a new room to your resort inventory.
      </p>
      <RoomForm
        form={form}
        setForm={setForm}
        onSubmit={handleSubmit}
        submitLabel={loading ? 'Adding Room…' : 'Add Room'}
        disabled={loading}
      />
    </div>
  );
}
