import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { teacherService } from "../services/apis";
import toast from "react-hot-toast";
import Modal from "../components/Modal";
import { Table } from "lucide-react";

const Teachers = () => {
  const [teachers, setTeachers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
  });

  useEffect(() => {
    loadTeachers();
  }, []);

  const loadTeachers = async () => {
    try {
      const data = await teacherService.getAll();
      setTeachers(data);
    } catch (error) {
      toast.error("Failed to load teachers");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (selectedTeacher) {
        await teacherService.update(selectedTeacher._id, formData);
        toast.success("Teacher updated successfully");
      } else {
        await teacherService.create(formData);
        toast.success("Teacher added successfully");
      }
      setShowModal(false);
      resetForm();
      loadTeachers();
    } catch (error) {
      toast.error("Operation failed");
    }
  };

  const handleEdit = (teacher) => {
    setSelectedTeacher(teacher);
    setFormData({
      name: teacher.name,
      email: teacher.email,
      phone: teacher.phone,
      department: teacher.department,
      designation: teacher.designation,
    });
    setShowModal(true);
  };

  const handleDelete = async (teacher) => {
    if (window.confirm("Are you sure you want to delete this teacher?")) {
      try {
        await teacherService.delete(teacher._id);
        toast.success("Teacher deleted successfully");
        loadTeachers();
      } catch (error) {
        toast.error("Failed to delete teacher");
      }
    }
  };

  const resetForm = () => {
    setFormData({ name: "", email: "", phone: "", department: "", designation: "" });
    setSelectedTeacher(null);
  };

  const columns = [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "phone", label: "Phone" },
    { key: "department", label: "Department" },
    { key: "designation", label: "Designation" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Teachers</h1>
          <p className="text-gray-600 mt-1">Manage your teaching staff</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
          <Plus size={20} />
          Add Teacher
        </button>
      </div>

      <div className="card">
        <Table columns={columns} data={teachers} onEdit={handleEdit} onDelete={handleDelete} />
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          resetForm();
        }}
        title={selectedTeacher ? "Edit Teacher" : "Add Teacher"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input-field" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="input-field" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
            <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="input-field" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
            <input type="text" value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })} className="input-field" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Designation</label>
            <input type="text" value={formData.designation} onChange={(e) => setFormData({ ...formData, designation: e.target.value })} className="input-field" required />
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
              {selectedTeacher ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Teachers;
