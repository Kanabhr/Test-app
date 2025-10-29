import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { subjectService } from "../services/apis";
import toast from "react-hot-toast";
import Modal from "../components/Modal";
import { Table } from "lucide-react";

const Subjects = () => {
  const [subjects, setSubjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    credits: "",
    type: "theory",
  });

  useEffect(() => {
    loadSubjects();
  }, []);

  const loadSubjects = async () => {
    try {
      const data = await subjectService.getAll();
      setSubjects(data);
    } catch (error) {
      toast.error("Failed to load subjects");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (selectedSubject) {
        await subjectService.update(selectedSubject._id, formData);
        toast.success("Subject updated successfully");
      } else {
        await subjectService.create(formData);
        toast.success("Subject created successfully");
      }
      setShowModal(false);
      resetForm();
      loadSubjects();
    } catch (error) {
      toast.error("Operation failed");
    }
  };

  const handleEdit = (subject) => {
    setSelectedSubject(subject);
    setFormData({
      name: subject.name,
      code: subject.code,
      credits: subject.credits,
      type: subject.type,
    });
    setShowModal(true);
  };

  const handleDelete = async (subject) => {
    if (window.confirm("Are you sure you want to delete this subject?")) {
      try {
        await subjectService.delete(subject._id);
        toast.success("Subject deleted successfully");
        loadSubjects();
      } catch (error) {
        toast.error("Failed to delete subject");
      }
    }
  };

  const resetForm = () => {
    setFormData({ name: "", code: "", credits: "", type: "theory" });
    setSelectedSubject(null);
  };

  const columns = [
    { key: "code", label: "Subject Code" },
    { key: "name", label: "Subject Name" },
    { key: "credits", label: "Credits" },
    {
      key: "type",
      label: "Type",
      render: (row) => <span className={`px-2 py-1 rounded-full text-xs font-medium ${row.type === "theory" ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"}`}>{row.type}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Subjects</h1>
          <p className="text-gray-600 mt-1">Manage your subjects and courses</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
          <Plus size={20} />
          Add Subject
        </button>
      </div>

      <div className="card">
        <Table columns={columns} data={subjects} onEdit={handleEdit} onDelete={handleDelete} />
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          resetForm();
        }}
        title={selectedSubject ? "Edit Subject" : "Add Subject"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Subject Code</label>
            <input type="text" value={formData.code} onChange={(e) => setFormData({ ...formData, code: e.target.value })} className="input-field" placeholder="e.g., CS101" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Subject Name</label>
            <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input-field" placeholder="e.g., Data Structures" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Credits</label>
            <input type="number" value={formData.credits} onChange={(e) => setFormData({ ...formData, credits: e.target.value })} className="input-field" placeholder="e.g., 4" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
            <select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} className="input-field" required>
              <option value="theory">Theory</option>
              <option value="practical">Practical</option>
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
              {selectedSubject ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Subjects;
