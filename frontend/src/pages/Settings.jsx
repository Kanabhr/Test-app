import { useState } from "react";
import { Save } from "lucide-react";
import toast from "react-hot-toast";

const Settings = () => {
  const [settings, setSettings] = useState({
    institutionName: "",
    startTime: "09:00",
    endTime: "17:00",
    periodDuration: 60,
    breakDuration: 15,
    workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Save settings logic
    toast.success("Settings saved successfully");
  };

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  const toggleDay = (day) => {
    setSettings((prev) => ({
      ...prev,
      workingDays: prev.workingDays.includes(day) ? prev.workingDays.filter((d) => d !== day) : [...prev.workingDays, day],
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Configure your timetable preferences</p>
      </div>

      <div className="card max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Institution Name</label>
            <input type="text" value={settings.institutionName} onChange={(e) => setSettings({ ...settings, institutionName: e.target.value })} className="input-field" placeholder="Enter institution name" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Start Time</label>
              <input type="time" value={settings.startTime} onChange={(e) => setSettings({ ...settings, startTime: e.target.value })} className="input-field" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">End Time</label>
              <input type="time" value={settings.endTime} onChange={(e) => setSettings({ ...settings, endTime: e.target.value })} className="input-field" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Period Duration (minutes)</label>
              <input type="number" value={settings.periodDuration} onChange={(e) => setSettings({ ...settings, periodDuration: e.target.value })} className="input-field" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Break Duration (minutes)</label>
              <input type="number" value={settings.breakDuration} onChange={(e) => setSettings({ ...settings, breakDuration: e.target.value })} className="input-field" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Working Days</label>
            <div className="flex flex-wrap gap-2">
              {days.map((day) => (
                <button key={day} type="button" onClick={() => toggleDay(day)} className={`px-4 py-2 rounded-lg transition-colors ${settings.workingDays.includes(day) ? "bg-primary-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}>
                  {day}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button type="submit" className="btn-primary flex items-center gap-2">
              <Save size={18} />
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Settings;
