
import { useEffect, useState } from "react";
import {
  Settings as SettingsIcon,
  Globe,
  Palette,
  ShieldCheck,
  Bell,
  Wrench,
  Save,
  Upload,
  LockKeyhole,
  Mail,
  Smartphone,
  Database,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

const defaultSettings = {
  platformName: "LearnSphere",
  supportEmail: "support@learnsphere.com",
  contactEmail: "hello@learnsphere.com",
  timezone: "Asia/Kolkata",
  language: "English",
  dateFormat: "DD MMM YYYY",
  primaryColor: "#2563eb",
  allowRegistration: true,
  requireEmailVerification: true,
  twoFactorAuth: true,
  sessionTimeout: "30",
  loginNotifications: true,
  paymentNotifications: true,
  newInstituteNotifications: true,
  weeklyReports: false,
  maintenanceMode: false,
  maintenanceMessage:
    "LearnSphere is currently undergoing scheduled maintenance. Please try again later.",
};

const tabs = [
  { id: "general", label: "General", icon: Globe },
  { id: "branding", label: "Branding", icon: Palette },
  { id: "security", label: "Security", icon: ShieldCheck },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "maintenance", label: "Maintenance", icon: Wrench },
];

function Toggle({ checked, onChange, label, description }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div>
        <p className="text-sm font-medium text-slate-800">{label}</p>
        {description && (
          <p className="mt-1 text-xs text-slate-500">{description}</p>
        )}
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
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
            checked ? "left-[22px]" : "left-0.5"
          }`}
        />
      </button>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>
      {children || (
        <input
          type={type}
          value={value}
          onChange={onChange}
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-50"
        />
      )}
    </div>
  );
}

function Section({ title, description, children }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-100 px-5 py-4">
        <h2 className="font-semibold text-slate-900">{title}</h2>
        <p className="mt-1 text-xs text-slate-500">{description}</p>
      </div>
      <div className="space-y-5 p-5">{children}</div>
    </section>
  );
}

export default function SuperAdminSettings() {
  const [activeTab, setActiveTab] = useState("general");
  const [settings, setSettings] = useState(defaultSettings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("superAdminSettings");
      if (stored) {
        setSettings({ ...defaultSettings, ...JSON.parse(stored) });
      }
    } catch {
      setSettings(defaultSettings);
    }
  }, []);

  const updateSetting = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));
    setSaved(false);
  };

  const saveSettings = () => {
    localStorage.setItem("superAdminSettings", JSON.stringify(settings));
    setSaved(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-500">
            Platform / Configuration / Settings
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
            Platform Settings
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your platform configuration and administrative preferences.
          </p>
        </div>

        <button
          onClick={saveSettings}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
        >
          <Save size={16} />
          Save Changes
        </button>
      </div>

      {saved && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          <CheckCircle2 size={17} />
          Settings saved successfully in this browser.
        </div>
      )}

      <div className="grid items-start gap-6 lg:grid-cols-[230px_minmax(0,1fr)]">
        {/* Settings Navigation */}
        <aside className="rounded-xl border border-slate-200 bg-white p-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium transition ${
                  active
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Icon size={17} />
                {tab.label}
              </button>
            );
          })}
        </aside>

        {/* Settings Content */}
        <div className="space-y-5">
          {activeTab === "general" && (
            <>
              <Section
                title="General Configuration"
                description="Configure the main details of your platform."
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    label="Platform Name"
                    value={settings.platformName}
                    onChange={(e) =>
                      updateSetting("platformName", e.target.value)
                    }
                  />
                  <Field
                    label="Support Email"
                    value={settings.supportEmail}
                    onChange={(e) =>
                      updateSetting("supportEmail", e.target.value)
                    }
                  />
                  <Field
                    label="Contact Email"
                    value={settings.contactEmail}
                    onChange={(e) =>
                      updateSetting("contactEmail", e.target.value)
                    }
                  />
                  <Field
                    label="Timezone"
                    value={settings.timezone}
                    onChange={(e) =>
                      updateSetting("timezone", e.target.value)
                    }
                  />
                  <Field
                    label="Language"
                    value={settings.language}
                    onChange={(e) =>
                      updateSetting("language", e.target.value)
                    }
                  />
                  <Field
                    label="Date Format"
                    value={settings.dateFormat}
                    onChange={(e) =>
                      updateSetting("dateFormat", e.target.value)
                    }
                  />
                </div>
              </Section>

              <Section
                title="Registration Preferences"
                description="Control how new accounts are registered."
              >
                <div className="divide-y divide-slate-100">
                  <Toggle
                    label="Allow New Registrations"
                    description="Allow new learners and institutes to register."
                    checked={settings.allowRegistration}
                    onChange={(value) =>
                      updateSetting("allowRegistration", value)
                    }
                  />
                  <Toggle
                    label="Require Email Verification"
                    description="Require users to verify their email address."
                    checked={settings.requireEmailVerification}
                    onChange={(value) =>
                      updateSetting("requireEmailVerification", value)
                    }
                  />
                </div>
              </Section>
            </>
          )}

          {activeTab === "branding" && (
            <Section
              title="Platform Branding"
              description="Manage the visual identity of LearnSphere."
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="mb-2 text-sm font-medium text-slate-700">
                    Platform Logo
                  </p>
                  <div className="flex min-h-36 flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 p-5 text-center">
                    <div className="mb-3 rounded-xl bg-blue-600 p-3 text-white">
                      {/* <GraduationCap size={26} /> */}
                    </div>
                    <p className="text-sm font-semibold text-slate-800">
                      LearnSphere
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Current logo preview
                    </p>
                    <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
                      <Upload size={14} />
                      Select Logo
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            updateSetting("logoFileName", file.name);
                          }
                        }}
                      />
                    </label>
                    {settings.logoFileName && (
                      <p className="mt-2 text-xs text-slate-500">
                        Selected: {settings.logoFileName}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-sm font-medium text-slate-700">
                    Primary Brand Color
                  </p>
                  <div className="flex items-center gap-3 rounded-lg border border-slate-200 p-4">
                    <input
                      type="color"
                      value={settings.primaryColor}
                      onChange={(e) =>
                        updateSetting("primaryColor", e.target.value)
                      }
                      className="h-11 w-14 cursor-pointer rounded border-0 bg-transparent"
                    />
                    <div>
                      <p className="text-sm font-medium text-slate-800">
                        Primary Color
                      </p>
                      <p className="text-xs text-slate-500">
                        {settings.primaryColor}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 p-4">
                <p className="text-sm font-medium text-slate-800">
                  Brand Preview
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <div
                    className="rounded-lg px-4 py-2.5 text-sm font-medium text-white"
                    style={{ backgroundColor: settings.primaryColor }}
                  >
                    Primary Button
                  </div>
                  <span
                    className="text-sm font-semibold"
                    style={{ color: settings.primaryColor }}
                  >
                    LearnSphere
                  </span>
                </div>
              </div>
            </Section>
          )}

          {activeTab === "security" && (
            <>
              <Section
                title="Authentication & Security"
                description="Manage account protection and session preferences."
              >
                <div className="divide-y divide-slate-100">
                  <Toggle
                    label="Two-Factor Authentication"
                    description="Require an additional verification step for admin accounts."
                    checked={settings.twoFactorAuth}
                    onChange={(value) =>
                      updateSetting("twoFactorAuth", value)
                    }
                  />
                </div>

                <Field
                  label="Session Timeout"
                  value={settings.sessionTimeout}
                  onChange={(e) =>
                    updateSetting("sessionTimeout", e.target.value)
                  }
                >
                  <select
                    value={settings.sessionTimeout}
                    onChange={(e) =>
                      updateSetting("sessionTimeout", e.target.value)
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="15">15 minutes</option>
                    <option value="30">30 minutes</option>
                    <option value="60">1 hour</option>
                    <option value="120">2 hours</option>
                  </select>
                </Field>
              </Section>

              <Section
                title="Security Information"
                description="Important security recommendations."
              >
                <div className="space-y-3">
                  <div className="flex items-start gap-3 rounded-lg bg-slate-50 p-4">
                    <LockKeyhole size={18} className="mt-0.5 text-slate-500" />
                    <div>
                      <p className="text-sm font-medium text-slate-800">
                        Protect administrator accounts
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Use strong passwords and enable multi-factor
                        authentication for privileged accounts.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-lg bg-slate-50 p-4">
                    <ShieldCheck size={18} className="mt-0.5 text-slate-500" />
                    <div>
                      <p className="text-sm font-medium text-slate-800">
                        Review account access regularly
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Remove access for administrators who no longer need
                        platform privileges.
                      </p>
                    </div>
                  </div>
                </div>
              </Section>
            </>
          )}

          {activeTab === "notifications" && (
            <Section
              title="Notification Preferences"
              description="Choose which platform events should trigger notifications."
            >
              <div className="divide-y divide-slate-100">
                <Toggle
                  label="New Institute Registration"
                  description="Receive an alert when a new institute registers."
                  checked={settings.newInstituteNotifications}
                  onChange={(value) =>
                    updateSetting("newInstituteNotifications", value)
                  }
                />
                <Toggle
                  label="Payment Notifications"
                  description="Receive alerts about payment activity."
                  checked={settings.paymentNotifications}
                  onChange={(value) =>
                    updateSetting("paymentNotifications", value)
                  }
                />
                <Toggle
                  label="Login Notifications"
                  description="Receive alerts for administrator sign-ins."
                  checked={settings.loginNotifications}
                  onChange={(value) =>
                    updateSetting("loginNotifications", value)
                  }
                />
                <Toggle
                  label="Weekly Platform Reports"
                  description="Receive a weekly platform performance summary."
                  checked={settings.weeklyReports}
                  onChange={(value) =>
                    updateSetting("weeklyReports", value)
                  }
                />
              </div>
            </Section>
          )}

          {activeTab === "maintenance" && (
            <>
              <Section
                title="Platform Maintenance"
                description="Configure platform availability preferences."
              >
                <div className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4">
                  <AlertTriangle
                    size={19}
                    className="mt-0.5 shrink-0 text-amber-600"
                  />
                  <div>
                    <p className="text-sm font-semibold text-amber-900">
                      Maintenance mode is a platform-wide setting.
                    </p>
                    <p className="mt-1 text-xs leading-5 text-amber-800">
                      In this prototype, the switch only saves a preference.
                      It does not block user access. Backend enforcement and
                      an authorized maintenance workflow must be implemented
                      before production use.
                    </p>
                  </div>
                </div>

                <div className="divide-y divide-slate-100">
                  <Toggle
                    label="Maintenance Mode"
                    description="Save the intended maintenance state for the platform."
                    checked={settings.maintenanceMode}
                    onChange={(value) =>
                      updateSetting("maintenanceMode", value)
                    }
                  />
                </div>

                <Field
                  label="Maintenance Message"
                  value={settings.maintenanceMessage}
                  onChange={(e) =>
                    updateSetting("maintenanceMessage", e.target.value)
                  }
                />
              </Section>

              <Section
                title="System Information"
                description="Basic information about the current prototype."
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-4">
                    <Database size={20} className="text-slate-500" />
                    <div>
                      <p className="text-xs text-slate-500">Data storage</p>
                      <p className="mt-1 text-sm font-medium text-slate-800">
                        Browser localStorage
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-4">
                    <Wrench size={20} className="text-slate-500" />
                    <div>
                      <p className="text-xs text-slate-500">Environment</p>
                      <p className="mt-1 text-sm font-medium text-slate-800">
                        Frontend prototype
                      </p>
                    </div>
                  </div>
                </div>
              </Section>
            </>
          )}

          <div className="flex justify-end">
            <button
              onClick={saveSettings}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              <Save size={16} />
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
