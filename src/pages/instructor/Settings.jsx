
import { useState } from "react";
import {
  UserRound,
  Bell,
  ShieldCheck,
  SlidersHorizontal,
  Save,
  Camera,
  LockKeyhole,
} from "lucide-react";

const defaultProfile = {
  name: "Krish Jatav",
  email: "instructor@learnsphere.com",
  phone: "+91 98765 43210",
  designation: "Full Stack Development Instructor",
  bio: "Instructor focused on helping students build practical development skills.",
};

const defaultNotifications = {
  email: true,
  newEnrollment: true,
  assignmentSubmission: true,
  assessmentUpdates: false,
  announcements: true,
};

const tabs = [
  { id: "profile", label: "Profile", icon: UserRound },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: ShieldCheck },
  { id: "preferences", label: "Preferences", icon: SlidersHorizontal },
];

export default function Settings() {
  const [activeTab, setActiveTab] = useState("profile");

  const [profile, setProfile] = useState(() => {
    try {
      return {
        ...defaultProfile,
        ...JSON.parse(localStorage.getItem("instructorProfile") || "{}"),
      };
    } catch {
      return defaultProfile;
    }
  });

  const [notifications, setNotifications] = useState(() => {
    try {
      return {
        ...defaultNotifications,
        ...JSON.parse(
          localStorage.getItem("instructorNotifications") || "{}"
        ),
      };
    } catch {
      return defaultNotifications;
    }
  });

  const [preferences, setPreferences] = useState(() => {
    try {
      return {
        language: "English",
        timezone: "Asia/Kolkata",
        ...JSON.parse(localStorage.getItem("instructorPreferences") || "{}"),
      };
    } catch {
      return {
        language: "English",
        timezone: "Asia/Kolkata",
      };
    }
  });

  const [passwords, setPasswords] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  const handleProfileSave = (e) => {
    e.preventDefault();

    localStorage.setItem("instructorProfile", JSON.stringify(profile));
    alert("Profile updated successfully.");
  };

  const handleNotificationsSave = () => {
    localStorage.setItem(
      "instructorNotifications",
      JSON.stringify(notifications)
    );
    alert("Notification preferences saved.");
  };

  const handlePreferencesSave = () => {
    localStorage.setItem(
      "instructorPreferences",
      JSON.stringify(preferences)
    );
    alert("Preferences saved successfully.");
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();

    if (!passwords.current || !passwords.newPassword || !passwords.confirm) {
      alert("Please complete all password fields.");
      return;
    }

    if (passwords.newPassword.length < 8) {
      alert("New password must contain at least 8 characters.");
      return;
    }

    if (passwords.newPassword !== passwords.confirm) {
      alert("New password and confirmation do not match.");
      return;
    }

    alert("Password change UI validated. Connect the backend API to update it securely.");

    setPasswords({
      current: "",
      newPassword: "",
      confirm: "",
    });
  };

  const updateProfile = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const toggleNotification = (key) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="mx-auto max-w-8xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Settings
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your instructor account and workspace preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        {/* Settings navigation */}
        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-3">
          <p className="px-3 pb-3 pt-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Account settings
          </p>

          <div className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
                    activeTab === tab.id
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Icon size={17} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Settings content */}
        <div className="min-w-0 lg:col-span-3">
          {activeTab === "profile" && (
            <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
              <SectionHeading
                title="Profile information"
                description="Update your personal and professional details."
              />

              <div className="mb-6 flex items-center gap-4 border-b border-slate-100 pb-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 text-xl font-semibold text-indigo-700">
                  {profile.name
                    .split(" ")
                    .map((word) => word[0])
                    .join("")
                    .slice(0, 2)}
                </div>

                <div>
                  <p className="font-medium text-slate-900">
                    {profile.name}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Instructor account
                  </p>
                  <button
                    type="button"
                    onClick={() => alert("Connect profile image upload API here.")}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600"
                  >
                    <Camera size={14} />
                    Change photo
                  </button>
                </div>
              </div>

              <form onSubmit={handleProfileSave} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <FormField label="Full name">
                    <input
                      name="name"
                      value={profile.name}
                      onChange={updateProfile}
                      className="settings-input"
                      required
                    />
                  </FormField>

                  <FormField label="Email address">
                    <input
                      type="email"
                      name="email"
                      value={profile.email}
                      onChange={updateProfile}
                      className="settings-input"
                      required
                    />
                  </FormField>

                  <FormField label="Phone number">
                    <input
                      name="phone"
                      value={profile.phone}
                      onChange={updateProfile}
                      className="settings-input"
                    />
                  </FormField>

                  <FormField label="Designation">
                    <input
                      name="designation"
                      value={profile.designation}
                      onChange={updateProfile}
                      className="settings-input"
                    />
                  </FormField>
                </div>

                <FormField label="Professional bio">
                  <textarea
                    name="bio"
                    rows={4}
                    value={profile.bio}
                    onChange={updateProfile}
                    className="settings-input resize-y"
                  />
                </FormField>

                <SaveButton />
              </form>
            </section>
          )}

          {activeTab === "notifications" && (
            <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
              <SectionHeading
                title="Notification preferences"
                description="Choose which updates you want to receive."
              />

              <div className="divide-y divide-slate-100">
                <NotificationRow
                  title="Email notifications"
                  description="Receive important workspace updates by email."
                  checked={notifications.email}
                  onChange={() => toggleNotification("email")}
                />

                <NotificationRow
                  title="New student enrollment"
                  description="Get notified when a student joins your course."
                  checked={notifications.newEnrollment}
                  onChange={() => toggleNotification("newEnrollment")}
                />

                <NotificationRow
                  title="Assignment submissions"
                  description="Know when students submit their assignments."
                  checked={notifications.assignmentSubmission}
                  onChange={() => toggleNotification("assignmentSubmission")}
                />

                <NotificationRow
                  title="Assessment updates"
                  description="Receive updates about assessment activity."
                  checked={notifications.assessmentUpdates}
                  onChange={() => toggleNotification("assessmentUpdates")}
                />

                <NotificationRow
                  title="Workspace announcements"
                  description="Receive important institute announcements."
                  checked={notifications.announcements}
                  onChange={() => toggleNotification("announcements")}
                />
              </div>

              <div className="mt-6">
                <SaveButton onClick={handleNotificationsSave} />
              </div>
            </section>
          )}

          {activeTab === "security" && (
            <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
              <SectionHeading
                title="Security"
                description="Manage your account password and security."
              />

              <div className="mb-6 flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                <LockKeyhole size={20} className="mt-0.5 text-slate-500" />
                <div>
                  <p className="text-sm font-medium text-slate-800">
                    Keep your account secure
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Use a strong password that you do not use on other websites.
                  </p>
                </div>
              </div>

              <form onSubmit={handlePasswordChange} className="space-y-5">
                <FormField label="Current password">
                  <input
                    type="password"
                    autoComplete="current-password"
                    value={passwords.current}
                    onChange={(e) =>
                      setPasswords({ ...passwords, current: e.target.value })
                    }
                    className="settings-input"
                    required
                  />
                </FormField>

                <FormField label="New password">
                  <input
                    type="password"
                    autoComplete="new-password"
                    value={passwords.newPassword}
                    onChange={(e) =>
                      setPasswords({
                        ...passwords,
                        newPassword: e.target.value,
                      })
                    }
                    className="settings-input"
                    required
                  />
                </FormField>

                <FormField label="Confirm new password">
                  <input
                    type="password"
                    autoComplete="new-password"
                    value={passwords.confirm}
                    onChange={(e) =>
                      setPasswords({ ...passwords, confirm: e.target.value })
                    }
                    className="settings-input"
                    required
                  />
                </FormField>

                <SaveButton label="Update password" />
              </form>

              <p className="mt-4 text-xs leading-5 text-slate-500">
                Password updates are not connected to authentication yet. In
                production, the server must verify the current password and
                securely hash the new password.
              </p>
            </section>
          )}

          {activeTab === "preferences" && (
            <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
              <SectionHeading
                title="Workspace preferences"
                description="Customize your language and regional settings."
              />

              <div className="space-y-5">
                <FormField label="Display language">
                  <select
                    value={preferences.language}
                    onChange={(e) =>
                      setPreferences({
                        ...preferences,
                        language: e.target.value,
                      })
                    }
                    className="settings-input bg-white"
                  >
                    <option>English</option>
                    <option>Hindi</option>
                  </select>
                </FormField>

                <FormField label="Timezone">
                  <select
                    value={preferences.timezone}
                    onChange={(e) =>
                      setPreferences({
                        ...preferences,
                        timezone: e.target.value,
                      })
                    }
                    className="settings-input bg-white"
                  >
                    <option value="Asia/Kolkata">
                      India Standard Time (UTC+05:30)
                    </option>
                    <option value="Asia/Dubai">Gulf Standard Time (UTC+04:00)</option>
                    <option value="Europe/London">United Kingdom</option>
                    <option value="America/New_York">Eastern Time</option>
                  </select>
                </FormField>

                <SaveButton onClick={handlePreferencesSave} />
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

function SectionHeading({ title, description }) {
  return (
    <div className="mb-6 border-b border-slate-100 pb-5">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
    </div>
  );
}

function FormField({ label, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>
      {children}
    </div>
  );
}

function SaveButton({ label = "Save changes", onClick }) {
  return (
    <button
      type={onClick ? "button" : "submit"}
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
    >
      <Save size={16} />
      {label}
    </button>
  );
}

function NotificationRow({ title, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div>
        <p className="text-sm font-medium text-slate-800">{title}</p>
        <p className="mt-1 text-xs text-slate-500">{description}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-indigo-600" : "bg-slate-200"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}
