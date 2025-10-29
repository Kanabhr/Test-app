import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { roomService } from "../services/apis";
import toast from "react-hot-toast";
import Modal from "../components/Modal";
import { Table } from "lucide-react";
const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    capacity: "",
    type: "classroom",
    building: "",
  });

  useEffect(() => {
    loadRooms();
  }, []);

  const loadRooms = async () => {
    try {
      const data = await roomService.getAll();
      setRooms(data);
    } catch (error) {
      toast.error("Failed to load rooms");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (selectedRoom) {
        await roomService.update(selectedRoom._id, formData);
        toast.success("Room updated successfully");
      } else {
        await roomService.create(formData);
        toast.success("Room added successfully");
      }
      setShowModal(false);
      resetForm();
      loadRooms();
    } catch (error) {
      toast.error("Operation failed");
    }
  };

  const handleEdit = (room) => {
    setSelectedRoom(room);
    setFormData({
      name: room.name,
      capacity: room.capacity,
      type: room.type,
      building: room.building,
    });
    setShowModal(true);
  };

  const handleDelete = async (room) => {
    if (window.confirm("Are you sure you want to delete this room?")) {
      try {
        await roomService.delete(room._id);
        toast.success("Room deleted successfully");
        loadRooms();
      } catch (error) {
        toast.error("Failed to delete room");
      }
    }
  };

  const resetForm = () => {
    setFormData({ name: "", capacity: "", type: "classroom", building: "" });
    setSelectedRoom(null);
  };

  const columns = [
    { key: "name", label: "Room Name" },
    { key: "building", label: "Building" },
    { key: "capacity", label: "Capacity" },
    {
      key: "type",
      label: "Type",
      render: (row) => <span className={`px-2 py-1 rounded-full text-xs font-medium ${row.type === "classroom" ? "bg-blue-100 text-blue-700" : "bg-purple-100 text-purple-700"}`}>{row.type}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Rooms</h1>
          <p className="text-gray-600 mt-1">Manage your classrooms and labs</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
          <Plus size={20} />
          Add Room
        </button>
      </div>

      <div className="card">
        <Table columns={columns} data={rooms} onEdit={handleEdit} onDelete={handleDelete} />
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          resetForm();
        }}
        title={selectedRoom ? "Edit Room" : "Add Room"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Room Name</label>
            <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input-field" placeholder="e.g., Room 101" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Building</label>
            <input type="text" value={formData.building} onChange={(e) => setFormData({ ...formData, building: e.target.value })} className="input-field" placeholder="e.g., Building A" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Capacity</label>
            <input type="number" value={formData.capacity} onChange={(e) => setFormData({ ...formData, capacity: e.target.value })} className="input-field" placeholder="e.g., 60" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
            <select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} className="input-field" required>
              <option value="classroom">Classroom</option>
              <option value="lab">Lab</option>
            </select>
          </div>

          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={() => {
                setShowModal(false);
                resetForm();
              }}
              className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {selectedRoom ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Rooms;
