
import { useState } from "react";
import {
  UserRound,
  Bell,
  ShieldCheck,
  Camera,
  Save,
  LockKeyhole,
  Mail,
  Globe,
} from "lucide-react";

export default function Settings() {
  const [activeTab, setActiveTab] = useState("Profile");

  const [profile, setProfile] = useState({
    name: "Krish Jatav",
    email: "krish@example.com",
    phone: "+91 98765 43210",
    bio: "Focused on continuous learning and professional growth.",
  });

  const [notifications, setNotifications] = useState({
    courseUpdates: true,
    assignmentReminders: true,
    learningReports: false,
    announcements: true,
  });

  const tabs = [
    { name: "Profile", icon: UserRound },
    { name: "Notifications", icon: Bell },
    { name: "Security", icon: ShieldCheck },
    { name: "Preferences", icon: Globe },
  ];

  const updateProfile = (e) => {
    e.preventDefault();
    alert("Profile changes saved locally for this demo.");
  };

  const updateField = (field, value) => {
    setProfile((current) => ({
      ...current,
      [field]: value,
    }));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <p className="text-sm font-medium text-slate-500">
          Workspace / Settings
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
          Settings
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your account and learning preferences.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        {/* Settings navigation */}
        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-3">
          <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Account settings
          </p>

          <div className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;

              return (
                <button
                  key={tab.name}
                  onClick={() => setActiveTab(tab.name)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    activeTab === tab.name
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <Icon size={18} />
                  {tab.name}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Settings content */}
        <section className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 md:p-7">
          {activeTab === "Profile" && (
            <form onSubmit={updateProfile} className="space-y-6">
              <div className="border-b border-slate-100 pb-5">
                <h2 className="font-semibold text-slate-900">
                  Profile information
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Update your personal account details.
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-xl font-semibold text-slate-700">
                  KJ
                </div>
                <div>
                  <p className="font-medium text-slate-800">
                    Profile picture
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Image upload will be available after backend integration.
                  </p>
                  <button
                    type="button"
                    disabled
                    className="mt-2 flex items-center gap-2 text-sm font-medium text-slate-400"
                  >
                    <Camera size={15} />
                    Change photo
                  </button>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Full name
                  </label>
                  <input
                    value={profile.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-slate-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Email address
                  </label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-slate-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Phone number
                  </label>
                  <input
                    value={profile.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-slate-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Account role
                  </label>
                  <input
                    value="Student"
                    disabled
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  About me
                </label>
                <textarea
                  rows={4}
                  value={profile.bio}
                  onChange={(e) => updateField("bio", e.target.value)}
                  className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-slate-400"
                />
              </div>

              <div className="flex justify-end border-t border-slate-100 pt-5">
                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
                >
                  <Save size={16} />
                  Save changes
                </button>
              </div>
            </form>
          )}

          {activeTab === "Notifications" && (
            <div>
              <div className="border-b border-slate-100 pb-5">
                <h2 className="font-semibold text-slate-900">
                  Notification preferences
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Choose which learning updates you want to receive.
                </p>
              </div>

              <div className="divide-y divide-slate-100">
                {[
                  {
                    key: "courseUpdates",
                    title: "Course updates",
                    description: "Updates about your enrolled courses.",
                  },
                  {
                    key: "assignmentReminders",
                    title: "Assignment reminders",
                    description: "Reminders about upcoming deadlines.",
                  },
                  {
                    key: "learningReports",
                    title: "Learning reports",
                    description: "Weekly reports about your progress.",
                  },
                  {
                    key: "announcements",
                    title: "Announcements",
                    description: "Important platform announcements.",
                  },
                ].map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-4 py-5"
                  >
                    <div>
                      <p className="text-sm font-medium text-slate-800">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {item.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={notifications[item.key]}
                      onClick={() =>
                        setNotifications((current) => ({
                          ...current,
                          [item.key]: !current[item.key],
                        }))
                      }
                      className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                        notifications[item.key]
                          ? "bg-slate-900"
                          : "bg-slate-300"
                      }`}
                    >
                      <span
                        className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                          notifications[item.key]
                            ? "left-6"
                            : "left-1"
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs text-slate-400">
                Notification preferences are temporary until connected to the backend.
              </p>
            </div>
          )}

          {activeTab === "Security" && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-5">
                <h2 className="font-semibold text-slate-900">
                  Security settings
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Manage your password and account security.
                </p>
              </div>

              <div className="flex items-start gap-4 rounded-lg border border-slate-200 p-4">
                <LockKeyhole className="mt-1 text-slate-500" size={20} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-800">
                    Password
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Change your account password regularly.
                  </p>
                  <button
                    type="button"
                    disabled
                    className="mt-3 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-400"
                  >
                    Change password
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-lg border border-slate-200 p-4">
                <Mail className="mt-1 text-slate-500" size={20} />
                <div>
                  <p className="text-sm font-medium text-slate-800">
                    Email verification
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Email verification status will appear here after authentication is implemented.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "Preferences" && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-5">
                <h2 className="font-semibold text-slate-900">
                  Learning preferences
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Customize your learning experience.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Language
                </label>
                <select className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-slate-400 md:max-w-sm">
                  <option>English</option>
                  <option>Hindi</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Time zone
                </label>
                <select className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-slate-400 md:max-w-sm">
                  <option>Asia/Kolkata (IST)</option>
                  <option>UTC</option>
                </select>
              </div>
            </div>
          )}
        </section>
      </div>

      <p className="text-xs text-slate-400">
        UI prototype only. Profile, security and preference changes are not yet persisted.
      </p>
    </div>
  );
}
