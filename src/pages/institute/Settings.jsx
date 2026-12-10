
import { useEffect, useState } from "react";
import {
  Building2,
  Palette,
  Bell,
  SlidersHorizontal,
  Save,
  Upload,
  Mail,
  ShieldCheck,
} from "lucide-react";

const defaultSettings = {
  name: "Bright Future Institute",
  email: "admin@brightfuture.edu",
  phone: "+91 98765 43210",
  website: "https://brightfuture.edu",
  address: "MG Road, Bangalore, Karnataka",
  description:
    "A professional learning institute focused on technology, career development and practical education.",
  primaryColor: "#2563eb",
  logoName: "",
  emailNotifications: true,
  studentNotifications: true,
  assessmentNotifications: true,
  weeklyReports: false,
  timezone: "Asia/Kolkata",
  language: "English",
  dateFormat: "DD MMM YYYY",
};

const tabs = [
  { id: "profile", label: "Institute Profile", icon: Building2 },
  { id: "branding", label: "Branding", icon: Palette },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "preferences", label: "Preferences", icon: SlidersHorizontal },
];

function Toggle({ label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-5 py-4">
      <div>
        <p className="text-sm font-medium text-slate-800">{label}</p>
        <p className="mt-1 text-xs text-slate-500">{description}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-blue-600" : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
    </label>
  );
}

export default function Settings() {
  const [activeTab, setActiveTab] = useState("profile");
  const [settings, setSettings] = useState(defaultSettings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("instituteSettings");
    if (stored) {
      try {
        setSettings({ ...defaultSettings, ...JSON.parse(stored) });
      } catch {
        setSettings(defaultSettings);
      }
    }
  }, []);

  const updateField = (field, value) => {
    setSettings((previous) => ({
      ...previous,
      [field]: value,
    }));
    setSaved(false);
  };

  const saveSettings = (event) => {
    event.preventDefault();
    localStorage.setItem("instituteSettings", JSON.stringify(settings));
    setSaved(true);
  };

  const handleLogo = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    updateField("logoName", file.name);
  };

  return (
    <div className="space-y-7 pb-8">
      {/* Header */}
      <div>
        <p className="text-sm text-slate-500">Workspace / Settings</p>
        <h1 className="mt-1 text-2xl font-semibold text-slate-900">
          Institute Settings
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your institute profile, workspace and preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
        {/* Settings navigation */}
        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-3">
          <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            General Settings
          </p>

          <div className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
                    active
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Icon size={18} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-lg bg-slate-50 p-3">
            <div className="flex items-center gap-2 text-slate-700">
              <ShieldCheck size={17} />
              <span className="text-xs font-semibold">Workspace Admin</span>
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-500">
              Only authorized administrators should update institute settings.
            </p>
          </div>
        </aside>

        {/* Settings content */}
        <form
          onSubmit={saveSettings}
          className="min-w-0 rounded-xl border border-slate-200 bg-white"
        >
          <div className="border-b border-slate-100 px-5 py-5 md:px-7">
            <h2 className="font-semibold text-slate-900">
              {tabs.find((tab) => tab.id === activeTab)?.label}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Update the information and configuration for your workspace.
            </p>
          </div>

          <div className="space-y-6 p-5 md:p-7">
            {activeTab === "profile" && (
              <>
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">
                    Basic Information
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Your institute's contact and identity information.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <Field
                    label="Institute Name"
                    value={settings.name}
                    onChange={(e) => updateField("name", e.target.value)}
                  />
                  <Field
                    label="Official Email"
                    type="email"
                    value={settings.email}
                    onChange={(e) => updateField("email", e.target.value)}
                  />
                  <Field
                    label="Contact Number"
                    value={settings.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                  />
                  <Field
                    label="Website"
                    value={settings.website}
                    onChange={(e) => updateField("website", e.target.value)}
                  />
                </div>

                <Field
                  label="Institute Address"
                  value={settings.address}
                  onChange={(e) => updateField("address", e.target.value)}
                />

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-700">
                    About Institute
                  </span>
                  <textarea
                    rows={4}
                    value={settings.description}
                    onChange={(e) => updateField("description", e.target.value)}
                    className="w-full resize-y rounded-lg border border-slate-200 px-3.5 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </label>
              </>
            )}

            {activeTab === "branding" && (
              <>
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">
                    Institute Branding
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Customize the visual identity of your institute workspace.
                  </p>
                </div>

                <div>
                  <p className="mb-2 text-sm font-medium text-slate-700">
                    Institute Logo
                  </p>
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 px-5 py-8 text-center hover:border-blue-300">
                    <Upload size={23} className="text-slate-400" />
                    <span className="mt-3 text-sm font-medium text-slate-700">
                      Upload institute logo
                    </span>
                    <span className="mt-1 text-xs text-slate-500">
                      PNG, JPG or SVG
                    </span>
                    {settings.logoName && (
                      <span className="mt-2 text-xs text-blue-600">
                        Selected: {settings.logoName}
                      </span>
                    )}
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/svg+xml"
                      onChange={handleLogo}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <p className="mb-3 text-sm font-medium text-slate-700">
                    Primary Brand Color
                  </p>
                  <div className="flex items-center gap-4">
                    <input
                      type="color"
                      value={settings.primaryColor}
                      onChange={(e) =>
                        updateField("primaryColor", e.target.value)
                      }
                      className="h-11 w-14 cursor-pointer rounded-lg border border-slate-200 bg-white p-1"
                    />
                    <span className="text-sm text-slate-600">
                      {settings.primaryColor}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 p-5">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Workspace Preview
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl text-lg font-semibold text-white"
                      style={{ backgroundColor: settings.primaryColor }}
                    >
                      {settings.name?.charAt(0) || "I"}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">
                        {settings.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        Institute Workspace
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === "notifications" && (
              <>
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">
                    Notification Preferences
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Choose which workspace updates you want to receive.
                  </p>
                </div>

                <div className="divide-y divide-slate-100">
                  <Toggle
                    label="Email Notifications"
                    description="Receive important institute updates through email."
                    checked={settings.emailNotifications}
                    onChange={(value) => updateField("emailNotifications", value)}
                  />
                  <Toggle
                    label="Student Updates"
                    description="Get notified when students join or update their profiles."
                    checked={settings.studentNotifications}
                    onChange={(value) => updateField("studentNotifications", value)}
                  />
                  <Toggle
                    label="Assessment Notifications"
                    description="Receive alerts for submissions and assessment activity."
                    checked={settings.assessmentNotifications}
                    onChange={(value) =>
                      updateField("assessmentNotifications", value)
                    }
                  />
                  <Toggle
                    label="Weekly Reports"
                    description="Receive a weekly summary of institute performance."
                    checked={settings.weeklyReports}
                    onChange={(value) => updateField("weeklyReports", value)}
                  />
                </div>
              </>
            )}

            {activeTab === "preferences" && (
              <>
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">
                    Workspace Preferences
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Configure regional and display preferences.
                  </p>
                </div>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-700">
                    Language
                  </span>
                  <select
                    value={settings.language}
                    onChange={(e) => updateField("language", e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                  >
                    <option>English</option>
                    <option>Hindi</option>
                  </select>
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-700">
                    Timezone
                  </span>
                  <select
                    value={settings.timezone}
                    onChange={(e) => updateField("timezone", e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="Asia/Kolkata">India Standard Time (IST)</option>
                    <option value="Asia/Dubai">Gulf Standard Time (GST)</option>
                    <option value="Europe/London">Greenwich Mean Time (GMT)</option>
                    <option value="America/New_York">Eastern Time (ET)</option>
                  </select>
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-700">
                    Date Format
                  </span>
                  <select
                    value={settings.dateFormat}
                    onChange={(e) => updateField("dateFormat", e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                  >
                    <option>DD MMM YYYY</option>
                    <option>DD/MM/YYYY</option>
                    <option>MM/DD/YYYY</option>
                    <option>YYYY-MM-DD</option>
                  </select>
                </label>
              </>
            )}
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center md:px-7">
            <p className="text-xs text-emerald-600">
              {saved ? "Settings saved successfully." : "Changes are not saved yet."}
            </p>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
            >
              <Save size={16} />
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
