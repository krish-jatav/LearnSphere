
import { useState } from "react";
import {
  Settings2,
  ShieldCheck,
  Wrench,
  Users,
  GraduationCap,
  BookOpen,
  ClipboardCheck,
  CreditCard,
  Bell,
  Save,
  RotateCcw,
} from "lucide-react";

const initialConfig = {
  maintenanceMode: false,
  allowRegistration: true,
  allowInstituteRegistration: true,
  emailNotifications: true,
  modules: {
    studentDashboard: true,
    instructorWorkspace: true,
    instituteWorkspace: true,
    assessments: true,
    certificates: true,
    subscriptions: true,
    support: true,
    reports: true,
  },
  preferences: {
    defaultLanguage: "English",
    defaultTimezone: "Asia/Kolkata",
    supportEmail: "support@learnsphere.com",
  },
};

const moduleList = [
  {
    key: "studentDashboard",
    title: "Student Dashboard",
    description: "Learning progress, courses and personal activity.",
    icon: GraduationCap,
  },
  {
    key: "instructorWorkspace",
    title: "Instructor Workspace",
    description: "Course creation, batches and student management.",
    icon: Users,
  },
  {
    key: "instituteWorkspace",
    title: "Institute Workspace",
    description: "Institute administration and workspace operations.",
    icon: BookOpen,
  },
  {
    key: "assessments",
    title: "Assessments",
    description: "Quizzes, assignments and submission reviews.",
    icon: ClipboardCheck,
  },
  {
    key: "certificates",
    title: "Certificates",
    description: "Course completion certificates.",
    icon: ShieldCheck,
  },
  {
    key: "subscriptions",
    title: "Subscriptions & Billing",
    description: "Institute plans, billing and payment features.",
    icon: CreditCard,
  },
  {
    key: "support",
    title: "Support Center",
    description: "Support tickets and help center.",
    icon: Bell,
  },
  {
    key: "reports",
    title: "Reports & Analytics",
    description: "Platform and institute performance reports.",
    icon: Settings2,
  },
];

const loadConfig = () => {
  try {
    const saved = localStorage.getItem("superAdminPlatformConfig");
    return saved
      ? {
          ...initialConfig,
          ...JSON.parse(saved),
          modules: {
            ...initialConfig.modules,
            ...(JSON.parse(saved).modules || {}),
          },
          preferences: {
            ...initialConfig.preferences,
            ...(JSON.parse(saved).preferences || {}),
          },
        }
      : initialConfig;
  } catch {
    return initialConfig;
  }
};

function Toggle({ checked, onChange, disabled = false }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition ${
        checked ? "bg-slate-900" : "bg-slate-300"
      } ${disabled ? "cursor-not-allowed opacity-50" : ""}`}
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
          checked ? "left-6" : "left-1"
        }`}
      />
    </button>
  );
}

function SettingRow({ title, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div>
        <p className="text-sm font-medium text-slate-800">{title}</p>
        <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
      </div>
      <Toggle checked={checked} onChange={onChange} />
    </div>
  );
}

export default function PlatformConfiguration() {
  const [config, setConfig] = useState(loadConfig);
  const [activeTab, setActiveTab] = useState("General");
  const [saved, setSaved] = useState(false);

  const updateConfig = (key, value) => {
    setConfig((current) => ({ ...current, [key]: value }));
    setSaved(false);
  };

  const updateModule = (key, value) => {
    setConfig((current) => ({
      ...current,
      modules: {
        ...current.modules,
        [key]: value,
      },
    }));
    setSaved(false);
  };

  const updatePreference = (key, value) => {
    setConfig((current) => ({
      ...current,
      preferences: {
        ...current.preferences,
        [key]: value,
      },
    }));
    setSaved(false);
  };

  const saveSettings = () => {
    localStorage.setItem(
      "superAdminPlatformConfig",
      JSON.stringify(config)
    );
    setSaved(true);
  };

  const resetSettings = () => {
    if (!window.confirm("Reset all platform settings to their defaults?")) {
      return;
    }

    setConfig(initialConfig);
    localStorage.removeItem("superAdminPlatformConfig");
    setSaved(false);
  };

  const tabs = ["General", "Modules", "Preferences"];

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Settings2 size={17} />
            Platform administration
          </div>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900">
            Platform Configuration
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage global settings and platform feature availability.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={resetSettings}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw size={16} />
            Reset
          </button>
          <button
            onClick={saveSettings}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
          >
            <Save size={16} />
            Save changes
          </button>
        </div>
      </div>

      {saved && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Platform configuration saved in this browser.
        </div>
      )}

      {config.maintenanceMode && (
        <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
          <Wrench size={20} className="mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-semibold">Maintenance mode is enabled</p>
            <p className="mt-1 text-xs leading-5">
              This is currently a saved UI preference. It does not block
              application access until backend enforcement is implemented.
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-5 xl:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
                activeTab === tab
                  ? "bg-slate-100 text-slate-900"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              {tab}
            </button>
          ))}
        </aside>

        <main className="min-w-0 space-y-5">
          {activeTab === "General" && (
            <>
              <section className="rounded-xl border border-slate-200 bg-white p-5">
                <h2 className="font-semibold text-slate-900">
                  Platform access
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Control registration and availability.
                </p>

                <div className="mt-3 divide-y divide-slate-100">
                  <SettingRow
                    title="Allow user registration"
                    description="Allow new individual learners to create accounts."
                    checked={config.allowRegistration}
                    onChange={(value) => updateConfig("allowRegistration", value)}
                  />
                  <SettingRow
                    title="Institute registration"
                    description="Allow new institutes to register on LearnSphere."
                    checked={config.allowInstituteRegistration}
                    onChange={(value) =>
                      updateConfig("allowInstituteRegistration", value)
                    }
                  />
                  <SettingRow
                    title="Email notifications"
                    description="Enable platform email notification functionality."
                    checked={config.emailNotifications}
                    onChange={(value) =>
                      updateConfig("emailNotifications", value)
                    }
                  />
                </div>
              </section>

              <section className="rounded-xl border border-red-200 bg-white p-5">
                <div className="flex items-center gap-2">
                  <Wrench size={19} className="text-red-600" />
                  <h2 className="font-semibold text-slate-900">
                    Maintenance mode
                  </h2>
                </div>
                <p className="mt-2 text-sm text-slate-500">
                  Intended for planned maintenance and platform upgrades.
                </p>
                <div className="mt-4 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
                  <div>
                    <p className="text-sm font-medium text-slate-800">
                      Enable maintenance mode
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Backend enforcement is not connected yet.
                    </p>
                  </div>
                  <Toggle
                    checked={config.maintenanceMode}
                    onChange={(value) =>
                      updateConfig("maintenanceMode", value)
                    }
                  />
                </div>
              </section>
            </>
          )}

          {activeTab === "Modules" && (
            <section className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="font-semibold text-slate-900">
                Feature availability
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Configure which product modules should be available.
              </p>

              <div className="mt-4 divide-y divide-slate-100">
                {moduleList.map((module) => {
                  const Icon = module.icon;

                  return (
                    <div
                      key={module.key}
                      className="flex items-center justify-between gap-4 py-4"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="rounded-lg bg-slate-100 p-2.5 text-slate-600">
                          <Icon size={18} />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-800">
                            {module.title}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {module.description}
                          </p>
                        </div>
                      </div>
                      <Toggle
                        checked={config.modules[module.key]}
                        onChange={(value) => updateModule(module.key, value)}
                      />
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {activeTab === "Preferences" && (
            <section className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="font-semibold text-slate-900">
                Default preferences
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Set default platform values.
              </p>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-medium text-slate-700">
                  Default language
                  <select
                    value={config.preferences.defaultLanguage}
                    onChange={(event) =>
                      updatePreference("defaultLanguage", event.target.value)
                    }
                    className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal"
                  >
                    <option>English</option>
                    <option>Hindi</option>
                  </select>
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Default timezone
                  <select
                    value={config.preferences.defaultTimezone}
                    onChange={(event) =>
                      updatePreference("defaultTimezone", event.target.value)
                    }
                    className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal"
                  >
                    <option value="Asia/Kolkata">Asia/Kolkata</option>
                    <option value="UTC">UTC</option>
                    <option value="Asia/Dubai">Asia/Dubai</option>
                    <option value="Europe/London">Europe/London</option>
                  </select>
                </label>

                <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                  Support email
                  <input
                    type="email"
                    value={config.preferences.supportEmail}
                    onChange={(event) =>
                      updatePreference("supportEmail", event.target.value)
                    }
                    className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-slate-400"
                  />
                </label>
              </div>
            </section>
          )}
        </main>
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        <p className="font-semibold">Production implementation note</p>
        <p className="mt-1 text-xs leading-5 text-amber-800">
          These controls currently update browser localStorage only. In
          production, store configuration in MongoDB and enforce module
          availability through backend middleware and role-based access
          control. Protect critical settings with audit logging.
        </p>
      </div>
    </div>
  );
}
