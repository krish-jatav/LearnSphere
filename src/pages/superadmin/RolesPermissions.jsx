
import { useMemo, useState } from "react";
import {
  ShieldCheck,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Check,
  LockKeyhole,
  Users,
} from "lucide-react";

const modules = [
  "Dashboard",
  "Institutes",
  "Users",
  "Students",
  "Courses",
  "Batches",
  "Assessments",
  "Subscriptions",
  "Payments",
  "Reports",
  "Settings",
  "Support",
  "Audit Logs",
];

const permissionTypes = ["View", "Create", "Edit", "Delete", "Manage"];

const defaultPermissions = () =>
  Object.fromEntries(
    modules.map((module) => [
      module,
      { View: false, Create: false, Edit: false, Delete: false, Manage: false },
    ])
  );

const makePermissions = (allowedModules) => {
  const permissions = defaultPermissions();

  allowedModules.forEach((module) => {
    permissions[module] = {
      View: true,
      Create: true,
      Edit: true,
      Delete: false,
      Manage: false,
    };
  });

  return permissions;
};

const initialRoles = [
  {
    id: "ROL001",
    name: "Super Admin",
    description: "Full platform administration and configuration.",
    users: 2,
    type: "System",
    permissions: Object.fromEntries(
      modules.map((module) => [
        module,
        { View: true, Create: true, Edit: true, Delete: true, Manage: true },
      ])
    ),
  },
  {
    id: "ROL002",
    name: "Institute Admin",
    description: "Manages an institute workspace and its operations.",
    users: 18,
    type: "System",
    permissions: makePermissions([
      "Dashboard", "Users", "Students", "Courses", "Batches",
      "Assessments", "Reports", "Settings", "Support",
    ]),
  },
  {
    id: "ROL003",
    name: "Instructor",
    description: "Manages assigned courses, batches and assessments.",
    users: 64,
    type: "System",
    permissions: makePermissions([
      "Dashboard", "Students", "Courses", "Batches",
      "Assessments", "Reports", "Support",
    ]),
  },
  {
    id: "ROL004",
    name: "Student",
    description: "Accesses learning content and personal progress.",
    users: 9620,
    type: "System",
    permissions: makePermissions([
      "Dashboard", "Courses", "Assessments", "Reports", "Support",
    ]),
  },
  {
    id: "ROL005",
    name: "Finance Admin",
    description: "Handles billing, payments and financial reports.",
    users: 8,
    type: "System",
    permissions: makePermissions([
      "Dashboard", "Subscriptions", "Payments", "Reports", "Support",
    ]),
  },
  {
    id: "ROL006",
    name: "Support Agent",
    description: "Handles support requests and user assistance.",
    users: 12,
    type: "System",
    permissions: makePermissions([
      "Dashboard", "Users", "Students", "Support",
    ]),
  },
];

const loadRoles = () => {
  try {
    const saved = localStorage.getItem("superAdminRoles");
    return saved ? JSON.parse(saved) : initialRoles;
  } catch {
    return initialRoles;
  }
};

export default function RolesPermissions() {
  const [roles, setRoles] = useState(loadRoles);
  const [selectedRoleId, setSelectedRoleId] = useState("ROL001");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingRole, setEditingRole] = useState(null);
  const [form, setForm] = useState({
    name: "",
    description: "",
    permissions: defaultPermissions(),
  });

  const selectedRole = roles.find((role) => role.id === selectedRoleId);

  const filteredRoles = useMemo(
    () =>
      roles.filter((role) =>
        `${role.name} ${role.description}`
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
    [roles, search]
  );

  const saveRoles = (updated) => {
    setRoles(updated);
    localStorage.setItem("superAdminRoles", JSON.stringify(updated));
  };

  const openCreate = () => {
    setEditingRole(null);
    setForm({
      name: "",
      description: "",
      permissions: defaultPermissions(),
    });
    setShowModal(true);
  };

  const openEdit = (role) => {
    setEditingRole(role);
    setForm({
      name: role.name,
      description: role.description,
      permissions: JSON.parse(JSON.stringify(role.permissions)),
    });
    setSelectedRoleId(role.id);
    setShowModal(true);
  };

  const togglePermission = (module, permission) => {
    setForm((current) => {
      const next = {
        ...current,
        permissions: {
          ...current.permissions,
          [module]: {
            ...current.permissions[module],
            [permission]: !current.permissions[module][permission],
          },
        },
      };

      // Manage grants the other permissions for this module.
      if (permission === "Manage" && next.permissions[module].Manage) {
        next.permissions[module] = {
          View: true,
          Create: true,
          Edit: true,
          Delete: true,
          Manage: true,
        };
      }

      return next;
    });
  };

  const handleSave = (event) => {
    event.preventDefault();

    const name = form.name.trim();
    if (!name) return;

    const duplicate = roles.some(
      (role) =>
        role.name.toLowerCase() === name.toLowerCase() &&
        role.id !== editingRole?.id
    );

    if (duplicate) {
      alert("A role with this name already exists.");
      return;
    }

    if (editingRole) {
      const updated = roles.map((role) =>
        role.id === editingRole.id
          ? { ...role, name, description: form.description, permissions: form.permissions }
          : role
      );
      saveRoles(updated);
    } else {
      const newRole = {
        id: `ROL${Date.now()}`,
        name,
        description: form.description,
        users: 0,
        type: "Custom",
        permissions: form.permissions,
      };
      saveRoles([...roles, newRole]);
      setSelectedRoleId(newRole.id);
    }

    setShowModal(false);
  };

  const deleteRole = (role) => {
    if (role.type === "System") {
      alert("System roles cannot be deleted.");
      return;
    }

    if (!window.confirm(`Delete the ${role.name} role?`)) return;

    const updated = roles.filter((item) => item.id !== role.id);
    saveRoles(updated);
    setSelectedRoleId(updated[0]?.id || "");
  };

  const permissionCount = (permissions = {}) =>
    Object.values(permissions).reduce(
      (total, values) =>
        total + Object.values(values).filter(Boolean).length,
      0
    );

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <ShieldCheck size={17} />
            Platform configuration
          </div>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900">
            Roles & Permissions
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage platform roles and control access to modules.
          </p>
        </div>

        <button
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
        >
          <Plus size={17} /> Create custom role
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total roles" value={roles.length} icon={<ShieldCheck size={19} />} />
        <StatCard
          label="System roles"
          value={roles.filter((role) => role.type === "System").length}
          icon={<LockKeyhole size={19} />}
        />
        <StatCard
          label="Assigned users"
          value={roles.reduce((total, role) => total + role.users, 0).toLocaleString("en-IN")}
          icon={<Users size={19} />}
        />
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[340px_minmax(0,1fr)]">
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 p-4">
            <h2 className="font-semibold text-slate-900">Platform roles</h2>
            <div className="relative mt-3">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search roles..."
                className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-slate-400"
              />
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {filteredRoles.map((role) => (
              <button
                key={role.id}
                onClick={() => setSelectedRoleId(role.id)}
                className={`w-full p-4 text-left transition hover:bg-slate-50 ${
                  selectedRoleId === role.id ? "bg-slate-50 border-l-2 border-slate-900" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-800">{role.name}</span>
                  <span className={`rounded-full px-2 py-0.5 text-xs ${
                    role.type === "System"
                      ? "bg-slate-100 text-slate-600"
                      : "bg-blue-50 text-blue-700"
                  }`}>
                    {role.type}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-xs text-slate-500">{role.description}</p>
                <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                  <span>{role.users.toLocaleString("en-IN")} assigned users</span>
                  <span>{permissionCount(role.permissions)} permissions</span>
                </div>
              </button>
            ))}

            {filteredRoles.length === 0 && (
              <p className="p-6 text-center text-sm text-slate-500">No roles found.</p>
            )}
          </div>
        </section>

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          {selectedRole ? (
            <>
              <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-semibold text-slate-900">{selectedRole.name}</h2>
                    <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600">
                      {selectedRole.type}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">{selectedRole.description}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => openEdit(selectedRole)}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm hover:bg-slate-50"
                  >
                    <Pencil size={15} /> Edit permissions
                  </button>
                  {selectedRole.type === "Custom" && (
                    <button
                      onClick={() => deleteRole(selectedRole)}
                      className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                      title="Delete role"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </div>

              <div className="grid gap-3 border-b border-slate-100 p-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-slate-500">Assigned users</p>
                  <p className="mt-1 text-xl font-semibold text-slate-900">
                    {selectedRole.users.toLocaleString("en-IN")}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Active permissions</p>
                  <p className="mt-1 text-xl font-semibold text-slate-900">
                    {permissionCount(selectedRole.permissions)}
                  </p>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-semibold text-slate-900">Module access</h3>
                <p className="mt-1 text-xs text-slate-500">
                  Current permissions assigned to this role.
                </p>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[620px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs text-slate-500">
                        <th className="py-3 pr-3 font-medium">Module</th>
                        {permissionTypes.map((permission) => (
                          <th key={permission} className="px-2 py-3 text-center font-medium">
                            {permission}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {modules.map((module) => (
                        <tr key={module} className="border-b border-slate-100">
                          <td className="py-3 pr-3 font-medium text-slate-700">{module}</td>
                          {permissionTypes.map((permission) => (
                            <td key={permission} className="px-2 py-3 text-center">
                              {selectedRole.permissions?.[module]?.[permission] ? (
                                <Check size={17} className="mx-auto text-emerald-600" />
                              ) : (
                                <span className="text-slate-300">—</span>
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : (
            <div className="p-12 text-center text-sm text-slate-500">
              Select a role to view its permissions.
            </div>
          )}
        </section>
      </div>

      <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        <LockKeyhole size={19} className="mt-0.5 shrink-0" />
        <div>
          <p className="font-semibold">Security note</p>
          <p className="mt-1 text-amber-800">
            These permissions are currently stored in browser localStorage for UI demonstration.
            Production access control must be enforced by backend authorization middleware,
            with institute-level tenant isolation.
          </p>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <form
            onSubmit={handleSave}
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl bg-white shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="font-semibold text-slate-900">
                  {editingRole ? "Edit role permissions" : "Create custom role"}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Assign only the permissions this role requires.
                </p>
              </div>
              <button type="button" onClick={() => setShowModal(false)} className="rounded-lg p-2 hover:bg-slate-100">
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4 overflow-y-auto p-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-slate-700">
                  Role name
                  <input
                    required
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                    placeholder="e.g. Content Manager"
                    className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-slate-400"
                  />
                </label>
                <label className="text-sm font-medium text-slate-700">
                  Description
                  <input
                    value={form.description}
                    onChange={(event) => setForm({ ...form, description: event.target.value })}
                    placeholder="Describe this role"
                    className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-slate-400"
                  />
                </label>
              </div>

              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full min-w-[620px] text-left text-sm">
                  <thead className="bg-slate-50">
                    <tr className="text-xs text-slate-500">
                      <th className="p-3 font-medium">Module</th>
                      {permissionTypes.map((permission) => (
                        <th key={permission} className="p-3 text-center font-medium">{permission}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {modules.map((module) => (
                      <tr key={module} className="border-t border-slate-100">
                        <td className="p-3 font-medium text-slate-700">{module}</td>
                        {permissionTypes.map((permission) => (
                          <td key={permission} className="p-3 text-center">
                            <input
                              type="checkbox"
                              checked={Boolean(form.permissions[module]?.[permission])}
                              onChange={() => togglePermission(module, permission)}
                              className="h-4 w-4 accent-slate-900"
                              aria-label={`${permission} ${module}`}
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t border-slate-100 p-4">
              <button type="button" onClick={() => setShowModal(false)} className="rounded-lg border border-slate-200 px-4 py-2 text-sm">
                Cancel
              </button>
              <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700">
                Save role
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, icon }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5">
      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="mt-2 text-2xl font-semibold text-slate-900">{value}</p>
      </div>
      <div className="rounded-lg bg-slate-100 p-3 text-slate-600">{icon}</div>
    </div>
  );
}
