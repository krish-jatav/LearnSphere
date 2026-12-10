
import { useState } from "react";
import {
  UserRound,
  ShieldCheck,
  LockKeyhole,
  Monitor,
  Smartphone,
  LogOut,
  Save,
  KeyRound,
  Mail,
  Clock3,
  AlertTriangle,
} from "lucide-react";

const defaultProfile = {
  name: "Platform Administrator",
  email: "admin@learnsphere.com",
  phone: "+91 98765 43210",
  role: "Super Admin",
  timezone: "Asia/Kolkata",
  twoFactor: false,
  loginAlerts: true,
};

const defaultSessions = [
  {
    id: "SES001",
    device: "Windows Desktop",
    browser: "Chrome",
    location: "Current session",
    lastActive: "Active now",
    current: true,
  },
  {
    id: "SES002",
    device: "Android Mobile",
    browser: "Chrome Mobile",
    location: "Other device",
    lastActive: "Yesterday",
    current: false,
  },
];

const loadData = () => {
  try {
    return {
      profile: {
        ...defaultProfile,
        ...JSON.parse(localStorage.getItem("superAdminProfile") || "{}"),
      },
      sessions: JSON.parse(
        localStorage.getItem("superAdminSessions") ||
          JSON.stringify(defaultSessions)
      ),
    };
  } catch {
    return { profile: defaultProfile, sessions: defaultSessions };
  }
};

export default function AdminProfile() {
  const [initialData] = useState(loadData);
  const [profile, setProfile] = useState(initialData.profile);
  const [sessions, setSessions] = useState(initialData.sessions);
  const [password, setPassword] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });
  const [message, setMessage] = useState("");

  const updateProfile = (key, value) => {
    setProfile((current) => ({ ...current, [key]: value }));
    setMessage("");
  };

  const saveProfile = (event) => {
    event.preventDefault();
    localStorage.setItem("superAdminProfile", JSON.stringify(profile));
    setMessage("Profile preferences saved successfully.");
  };

  const changePassword = (event) => {
    event.preventDefault();

    if (password.newPassword.length < 8) {
      setMessage("New password must contain at least 8 characters.");
      return;
    }

    if (password.newPassword !== password.confirm) {
      setMessage("New password and confirmation do not match.");
      return;
    }

    setPassword({ current: "", newPassword: "", confirm: "" });
    setMessage(
      "Password form validated. Connect the backend password API to update your actual password."
    );
  };

  const revokeSession = (sessionId) => {
    if (!window.confirm("End this session?")) return;

    const updated = sessions.filter((session) => session.id !== sessionId);
    setSessions(updated);
    localStorage.setItem("superAdminSessions", JSON.stringify(updated));
  };

  const revokeOtherSessions = () => {
    if (!window.confirm("End all other sessions?")) return;

    const updated = sessions.filter((session) => session.current);
    setSessions(updated);
    localStorage.setItem("superAdminSessions", JSON.stringify(updated));
  };

  return (
    <div className="space-y-6 pb-8">
      <div>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <ShieldCheck size={17} />
          Account administration
        </div>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900">
          Admin Profile & Security
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your administrator profile and account security preferences.
        </p>
      </div>

      {message && (
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
          {message}
        </div>
      )}

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-5">
          <form
            onSubmit={saveProfile}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
              <UserRound size={19} className="text-slate-600" />
              <div>
                <h2 className="font-semibold text-slate-900">Personal information</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Update your administrator account details.
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-slate-700">
                Full name
                <input
                  value={profile.name}
                  onChange={(event) => updateProfile("name", event.target.value)}
                  required
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-slate-400"
                />
              </label>

              <label className="text-sm font-medium text-slate-700">
                Email address
                <input
                  type="email"
                  value={profile.email}
                  onChange={(event) => updateProfile("email", event.target.value)}
                  required
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-slate-400"
                />
              </label>

              <label className="text-sm font-medium text-slate-700">
                Phone number
                <input
                  value={profile.phone}
                  onChange={(event) => updateProfile("phone", event.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-slate-400"
                />
              </label>

              <label className="text-sm font-medium text-slate-700">
                Account role
                <input
                  value={profile.role}
                  disabled
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-500"
                />
              </label>

              <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                Timezone
                <select
                  value={profile.timezone}
                  onChange={(event) => updateProfile("timezone", event.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal"
                >
                  <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                  <option value="UTC">UTC</option>
                  <option value="Asia/Dubai">Asia/Dubai</option>
                  <option value="Europe/London">Europe/London</option>
                </select>
              </label>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
              >
                <Save size={16} /> Save profile
              </button>
            </div>
          </form>

          <form
            onSubmit={changePassword}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
              <KeyRound size={19} className="text-slate-600" />
              <div>
                <h2 className="font-semibold text-slate-900">Change password</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Verify your current password before changing it.
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <label className="block text-sm font-medium text-slate-700">
                Current password
                <input
                  type="password"
                  required
                  value={password.current}
                  onChange={(event) =>
                    setPassword({ ...password, current: event.target.value })
                  }
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal"
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-slate-700">
                  New password
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={password.newPassword}
                    onChange={(event) =>
                      setPassword({ ...password, newPassword: event.target.value })
                    }
                    className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal"
                  />
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Confirm new password
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={password.confirm}
                    onChange={(event) =>
                      setPassword({ ...password, confirm: event.target.value })
                    }
                    className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal"
                  />
                </label>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                <LockKeyhole size={16} /> Update password
              </button>
            </div>
          </form>

          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
              <Monitor size={19} className="text-slate-600" />
              <div>
                <h2 className="font-semibold text-slate-900">Active sessions</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Review devices where your account is signed in.
                </p>
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {sessions.map((session) => (
                <div
                  key={session.id}
                  className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-slate-100 p-2.5 text-slate-600">
                      {session.device.includes("Android") ? (
                        <Smartphone size={19} />
                      ) : (
                        <Monitor size={19} />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-800">
                        {session.device}
                        {session.current && (
                          <span className="ml-2 rounded-full bg-emerald-50 px-2 py-1 text-xs text-emerald-700">
                            Current
                          </span>
                        )}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {session.browser} · {session.location}
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                        <Clock3 size={12} /> {session.lastActive}
                      </p>
                    </div>
                  </div>

                  {!session.current && (
                    <button
                      onClick={() => revokeSession(session.id)}
                      className="inline-flex items-center gap-2 self-start rounded-lg border border-red-200 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 sm:self-center"
                    >
                      <LogOut size={14} /> End session
                    </button>
                  )}
                </div>
              ))}

              {sessions.length === 0 && (
                <p className="py-6 text-center text-sm text-slate-500">
                  No active sessions found.
                </p>
              )}
            </div>

            {sessions.some((session) => !session.current) && (
              <div className="mt-3 flex justify-end">
                <button
                  onClick={revokeOtherSessions}
                  className="text-sm font-medium text-red-600 hover:text-red-700"
                >
                  End all other sessions
                </button>
              </div>
            )}
          </section>
        </div>

        <aside className="space-y-5">
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2">
              <ShieldCheck size={19} className="text-slate-600" />
              <h2 className="font-semibold text-slate-900">Security preferences</h2>
            </div>

            <div className="mt-4 divide-y divide-slate-100">
              <div className="py-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-slate-800">
                      Two-factor authentication
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Require an additional verification step at login.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={profile.twoFactor}
                    onChange={(event) =>
                      updateProfile("twoFactor", event.target.checked)
                    }
                    className="mt-1 h-4 w-4 accent-slate-900"
                  />
                </div>
              </div>

              <div className="py-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-slate-800">
                      Login alerts
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Receive alerts for new account sign-ins.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={profile.loginAlerts}
                    onChange={(event) =>
                      updateProfile("loginAlerts", event.target.checked)
                    }
                    className="mt-1 h-4 w-4 accent-slate-900"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={saveProfile}
              className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Save security preferences
            </button>
          </section>

          <section className="rounded-xl border border-amber-200 bg-amber-50 p-5">
            <div className="flex items-center gap-2 text-amber-800">
              <AlertTriangle size={18} />
              <h2 className="text-sm font-semibold">Security reminder</h2>
            </div>
            <p className="mt-2 text-xs leading-5 text-amber-800">
              Use a unique password and enable two-factor authentication for
              administrator accounts.
            </p>
          </section>
        </aside>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <Mail size={18} className="mt-0.5 text-slate-500" />
        <div>
          <p className="text-sm font-medium text-slate-800">
            Backend integration required
          </p>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            Profile updates, password changes, two-factor authentication and
            session revocation are demo interactions. Production must use
            authenticated APIs, secure password hashing, server-managed
            sessions and verified MFA.
          </p>
        </div>
      </div>
    </div>
  );
}
