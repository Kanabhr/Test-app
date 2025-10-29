import { useEffect, useState } from "react";
import { Calendar, Users, BookOpen, GraduationCap, Building, Clock } from "lucide-react";
// import { classService, subjectService, teacherService, roomService, timetableService } from "./services/apis";
import { classService, subjectService, teacherService, roomService, timetableService } from "../services/apis";
const Dashboard = () => {
  const [stats, setStats] = useState({
    classes: 0,
    subjects: 0,
    teachers: 0,
    rooms: 0,
    timetables: 0,
  });
  const [recentTimetables, setRecentTimetables] = useState([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [classes, subjects, teachers, rooms, timetables] = await Promise.all([classService.getAll(), subjectService.getAll(), teacherService.getAll(), roomService.getAll(), timetableService.getAll()]);

      setStats({
        classes: classes.length,
        subjects: subjects.length,
        teachers: teachers.length,
        rooms: rooms.length,
        timetables: timetables.length,
      });

      setRecentTimetables(timetables.slice(0, 5));
    } catch (error) {
      console.error("Failed to load dashboard data:", error);
    }
  };

  const statCards = [
    { icon: Users, label: "Total Classes", value: stats.classes, color: "bg-blue-500" },
    { icon: BookOpen, label: "Subjects", value: stats.subjects, color: "bg-green-500" },
    { icon: GraduationCap, label: "Teachers", value: stats.teachers, color: "bg-purple-500" },
    { icon: Building, label: "Rooms", value: stats.rooms, color: "bg-orange-500" },
    { icon: Calendar, label: "Timetables", value: stats.timetables, color: "bg-pink-500" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's your overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {statCards.map((stat, index) => (
          <div key={index} className="card hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="text-white" size={24} />
              </div>
              <div>
                <p className="text-gray-600 text-sm">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Recent Timetables</h2>
          <div className="space-y-3">
            {recentTimetables.length > 0 ? (
              recentTimetables.map((tt, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Calendar size={18} className="text-primary-600" />
                    <div>
                      <p className="font-medium">{tt.name}</p>
                      <p className="text-sm text-gray-600">{tt.class?.name}</p>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">{new Date(tt.createdAt).toLocaleDateString()}</span>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">No timetables yet</p>
            )}
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <button className="p-4 bg-primary-50 text-primary-700 rounded-lg hover:bg-primary-100 transition-colors text-left">
              <Calendar size={20} className="mb-2" />
              <p className="font-medium">Create Timetable</p>
            </button>
            <button className="p-4 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors text-left">
              <Users size={20} className="mb-2" />
              <p className="font-medium">Add Class</p>
            </button>
            <button className="p-4 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors text-left">
              <GraduationCap size={20} className="mb-2" />
              <p className="font-medium">Add Teacher</p>
            </button>
            <button className="p-4 bg-orange-50 text-orange-700 rounded-lg hover:bg-orange-100 transition-colors text-left">
              <BookOpen size={20} className="mb-2" />
              <p className="font-medium">Add Subject</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
