import { useEffect, useState } from "react";
import { Plus, Download, Eye } from "lucide-react";

import { timetableService, classService } from "../services/apis";
import toast from "react-hot-toast";
import Modal from "../components/Modal";
import { Table } from "lucide-react";

const Timetable = () => {
  const [timetables, setTimetables] = useState([]);
  const [classes, setClasses] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [viewModal, setViewModal] = useState(false);
  const [selectedTimetable, setSelectedTimetable] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    classId: "",
    semester: "",
    academicYear: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [timetablesData, classesData] = await Promise.all([timetableService.getAll(), classService.getAll()]);
      setTimetables(timetablesData);
      setClasses(classesData);
    } catch (error) {
      toast.error("Failed to load data");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (selectedTimetable) {
        await timetableService.update(selectedTimetable._id, formData);
        toast.success("Timetable updated successfully");
      } else {
        await timetableService.create(formData);
        toast.success("Timetable created successfully");
      }
      setShowModal(false);
      resetForm();
      loadData();
    } catch (error) {
      toast.error("Operation failed");
    }
  };

  const handleEdit = (timetable) => {
    setSelectedTimetable(timetable);
    setFormData({
      name: timetable.name,
      classId: timetable.classId,
      semester: timetable.semester,
      academicYear: timetable.academicYear,
    });
    setShowModal(true);
  };

  const handleDelete = async (timetable) => {
    if (window.confirm("Are you sure you want to delete this timetable?")) {
      try {
        await timetableService.delete(timetable._id);
        toast.success("Timetable deleted successfully");
        loadData();
      } catch (error) {
        toast.error("Failed to delete timetable");
      }
    }
  };

  const handleView = async (timetable) => {
    try {
      const data = await timetableService.getById(timetable._id);
      setSelectedTimetable(data);
      setViewModal(true);
    } catch (error) {
      toast.error("Failed to load timetable details");
    }
  };

  const resetForm = () => {
    setFormData({ name: "", classId: "", semester: "", academicYear: "" });
    setSelectedTimetable(null);
  };

  const columns = [
    { key: "name", label: "Name" },
    { key: "class", label: "Class", render: (row) => row.class?.name || "N/A" },
    { key: "semester", label: "Semester" },
    { key: "academicYear", label: "Academic Year" },
    {
      key: "createdAt",
      label: "Created At",
      render: (row) => new Date(row.createdAt).toLocaleDateString(),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Timetables</h1>
          <p className="text-gray-600 mt-1">Manage your class timetables</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
          <Plus size={20} />
          Create Timetable
        </button>
      </div>

      <div className="card">
        <Table columns={columns} data={timetables} onEdit={handleEdit} onDelete={handleDelete} />
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          resetForm();
        }}
        title={selectedTimetable ? "Edit Timetable" : "Create Timetable"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Timetable Name</label>
            <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input-field" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Class</label>
            <select value={formData.classId} onChange={(e) => setFormData({ ...formData, classId: e.target.value })} className="input-field" required>
              <option value="">Select Class</option>
              {classes.map((cls) => (
                <option key={cls._id} value={cls._id}>
                  {cls.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Semester</label>
            <input type="text" value={formData.semester} onChange={(e) => setFormData({ ...formData, semester: e.target.value })} className="input-field" placeholder="e.g., Spring 2024" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Academic Year</label>
            <input type="text" value={formData.academicYear} onChange={(e) => setFormData({ ...formData, academicYear: e.target.value })} className="input-field" placeholder="e.g., 2023-2024" required />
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
              {selectedTimetable ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Timetable;
