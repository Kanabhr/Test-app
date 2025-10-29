import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { classService } from "../services/apis";
import toast from "react-hot-toast";
import Modal from "../components/Modal";
import { Table } from "lucide-react";

const Classes = () => {
  const [classes, setClasses] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    section: "",
    semester: "",
    students: "",
  });

  useEffect(() => {
    loadClasses();
  }, []);

  const loadClasses = async () => {
    try {
      const data = await classService.getAll();
      setClasses(data);
    } catch (error) {
      toast.error("Failed to load classes");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (selectedClass) {
        await classService.update(selectedClass._id, formData);
        toast.success("Class updated successfully");
      } else {
        await classService.create(formData);
        toast.success("Class created successfully");
      }
      setShowModal(false);
      resetForm();
      loadClasses();
    } catch (error) {
      toast.error("Operation failed");
    }
  };

  const handleEdit = (cls) => {
    setSelectedClass(cls);
    setFormData({
      name: cls.name,
      section: cls.section,
      semester: cls.semester,
      students: cls.students,
    });
    setShowModal(true);
  };

  const handleDelete = async (cls) => {
    if (window.confirm("Are you sure you want to delete this class?")) {
      try {
        await classService.delete(cls._id);
        toast.success("Class deleted successfully");
        loadClasses();
      } catch (error) {
        toast.error("Failed to delete class");
      }
    }
  };

  const resetForm = () => {
    setFormData({ name: "", section: "", semester: "", students: "" });
    setSelectedClass(null);
  };

  const columns = [
    { key: "name", label: "Class Name" },
    { key: "section", label: "Section" },
    { key: "semester", label: "Semester" },
    { key: "students", label: "Students" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Classes</h1>
          <p className="text-gray-600 mt-1">Manage your classes and sections</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
          <Plus size={20} />
          Add Class
        </button>
      </div>

      <div className="card">
        <Table columns={columns} data={classes} onEdit={handleEdit} onDelete={handleDelete} />
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          resetForm();
        }}
        title={selectedClass ? "Edit Class" : "Add Class"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Class Name</label>
            <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input-field" placeholder="e.g., Computer Science" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Section</label>
            <input type="text" value={formData.section} onChange={(e) => setFormData({ ...formData, section: e.target.value })} className="input-field" placeholder="e.g., A" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Semester</label>
            <input type="text" value={formData.semester} onChange={(e) => setFormData({ ...formData, semester: e.target.value })} className="input-field" placeholder="e.g., 5th" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Number of Students</label>
            <input type="number" value={formData.students} onChange={(e) => setFormData({ ...formData, students: e.target.value })} className="input-field" placeholder="e.g., 60" required />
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
              {selectedClass ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Classes;
