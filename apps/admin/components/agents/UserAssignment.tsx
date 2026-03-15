import { useState, useEffect } from "react";
import { useGetAgentsByAdminQuery, useAssignUserToAgentMutation } from "@/store/api/agent-api";
import { useSearchUsersQuery } from "@/store/api/user-api";

interface UserAssignmentProps {
  agentId?: string;
}

export function UserAssignment({ agentId }: UserAssignmentProps) {
  const [selectedAgent, setSelectedAgent] = useState(agentId || "");
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [toast, setToast] = useState<{ show: boolean; message: string; type: "success" | "error" }>({
    show: false,
    message: "",
    type: "success",
  });

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearchTerm(searchTerm), 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const { data: usersData, isLoading: usersLoading } = useSearchUsersQuery(
    debouncedSearchTerm || "",
    { skip: !debouncedSearchTerm }
  );

  const { data, isLoading: agentsLoading } = useGetAgentsByAdminQuery({
    moduleId: "",
    page: 1,
    limit: 100,
  });

  const [assignUserToAgent, { isLoading: assigning }] = useAssignUserToAgentMutation();

  const agents = data?.data?.agents || [];
  const users: any[] = (usersData as any)?.results || [];

  const filteredUsers = users.filter((user: any) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.phone.includes(searchTerm)
  );

  const selectedAgentData = agents.find((a: any) => a.id === selectedAgent);

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast((t) => ({ ...t, show: false })), 3000);
  };

  const handleAssignment = async () => {
    if (!selectedAgent || selectedUsers.length === 0) return;
    try {
      await assignUserToAgent({ userIds: selectedUsers, agentId: selectedAgent }).unwrap();
      showToast(`${selectedUsers.length} user(s) assigned to ${selectedAgentData?.name}`, "success");
      setSelectedUsers([]);
    } catch (error: any) {
      showToast(error?.data?.message || "Failed to assign users", "error");
    }
  };

  const toggleUser = (userId: string) => {
    setSelectedUsers((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]
    );
  };

  const selectAll = () => {
    const ids = filteredUsers.map((u: any) => u.id);
    setSelectedUsers((prev) => Array.from(new Set([...prev, ...ids])));
  };

  const clearAll = () => setSelectedUsers([]);

  const getInitials = (name: string) =>
    name.split(" ").map((w: string) => w[0]).join("").toUpperCase().slice(0, 2);

  const avatarColors = [
    "bg-blue-100 text-blue-700",
    "bg-purple-100 text-purple-700",
    "bg-teal-100 text-teal-700",
    "bg-amber-100 text-amber-700",
    "bg-rose-100 text-rose-700",
    "bg-green-100 text-green-700",
  ];

  const getAvatarColor = (id: string) =>
    avatarColors[id.charCodeAt(id.length - 1) % avatarColors.length];

  return (
    <div className="space-y-5">

      {/* Two-panel layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200 border border-gray-200 rounded-xl overflow-hidden">

        {/* LEFT — Step 1: Choose Agent */}
        <div className="p-5">
          <p className="text-[11px] font-medium tracking-widest uppercase text-gray-400 mb-4">
            1 — Choose agent
          </p>

          {agentsLoading ? (
            <div className="space-y-2">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-14 bg-gray-100 rounded-lg animate-pulse" />
              ))}
            </div>
          ) : agents.length === 0 ? (
            <div className="text-sm text-gray-400 text-center py-8">No agents available</div>
          ) : (
            <div className="space-y-2">
              {agents.map((agent: any) => {
                const isActive = selectedAgent === agent.id;
                return (
                  <button
                    key={agent.id}
                    type="button"
                    onClick={() => setSelectedAgent(agent.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border text-left transition-all ${isActive
                        ? "border-blue-400 bg-blue-50"
                        : "border-gray-200 hover"
                      }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 transition-all ${isActive ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"
                        }`}
                    >
                      {getInitials(agent.name)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium truncate ${isActive ? "text-blue-800" : "text-gray-900"}`}>
                        {agent.name}
                      </p>
                      <p className={`text-xs truncate ${isActive ? "text-blue-500" : "text-gray-400"}`}>
                        {agent.moduleId}
                      </p>
                    </div>
                    {isActive && (
                      <svg className="w-4 h-4 text-blue-500 flex-shrink-0" viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="8" r="7" fill="#3B82F6" />
                        <path d="M5 8l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* RIGHT — Step 2: Select Users */}
        <div className="p-5 flex flex-col gap-3">
          <p className="text-[11px] font-medium tracking-widest uppercase text-gray-400">
            2 — Select users
          </p>

          {/* Search */}
          <div className="relative">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400"
              viewBox="0 0 14 14" fill="none"
            >
              <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.2" />
              <path d="M9.5 9.5L12.5 12.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, email, or phone"
              className="w-full pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* List header */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-400">
              {usersLoading
                ? "Searching..."
                : debouncedSearchTerm
                  ? `${filteredUsers.length} result${filteredUsers.length !== 1 ? "s" : ""}`
                  : "Type to search"}
            </span>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={selectAll}
                className="text-xs text-blue-600 hover:underline"
              >
                Select all
              </button>
              <button
                type="button"
                onClick={clearAll}
                className="text-xs text-gray-500 hover:underline"
              >
                Clear
              </button>
            </div>
          </div>

          {/* User list */}
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            {usersLoading ? (
              <div className="space-y-px">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-12 animate-pulse border-b border-gray-100 last:border-0" />
                ))}
              </div>
            ) : filteredUsers.length > 0 ? (
              <div className="max-h-64 overflow-y-auto divide-y divide-gray-100">
                {filteredUsers.map((user: any) => {
                  const isSelected = selectedUsers.includes(user.id);
                  return (
                    <div
                      key={user.id}
                      onClick={() => toggleUser(user.id)}
                      className={`flex items-center gap-3 px-3 py-2.5 cursor-pointer transition-colors ${isSelected ? "bg-blue-50" : "hover"
                        }`}
                    >
                      {/* Checkbox */}
                      <div
                        className={`w-4 h-4 rounded border flex-shrink-0 flex items-center justify-center transition-all ${isSelected
                            ? "bg-blue-600 border-blue-600"
                            : "border-gray-300"
                          }`}
                      >
                        {isSelected && (
                          <svg className="w-2.5 h-2.5" viewBox="0 0 10 8" fill="none">
                            <path d="M1 4l3 3 5-6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </div>

                      {/* Avatar */}
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-medium flex-shrink-0 ${getAvatarColor(user.id)}`}>
                        {getInitials(user.name)}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium truncate ${isSelected ? "text-blue-800" : "text-gray-900"}`}>
                          {user.name}
                        </p>
                        <p className="text-xs text-gray-400 truncate">
                          {user.email} &bull; {user.phone}
                        </p>
                      </div>

                      {/* Already assigned badge */}
                      {user.agentId && (
                        <span className="flex-shrink-0 text-[10px] px-2 py-0.5 rounded-full bg-green-50 text-green-700 border border-green-100">
                          Assigned
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-8 text-center text-sm text-gray-400">
                {debouncedSearchTerm ? "No users found" : "Search for users to begin"}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer — summary + action */}
      <div className="flex items-center gap-4 px-1">
        <div className="flex-1 min-w-0">
          {selectedUsers.length > 0 ? (
            <>
              <p className="text-sm text-gray-600">
                <span className="font-medium text-gray-900">{selectedUsers.length} user{selectedUsers.length !== 1 ? "s" : ""}</span>
                {selectedAgentData ? (
                  <> &rarr; <span className="font-medium text-gray-900">{selectedAgentData.name}</span></>
                ) : (
                  <span className="text-gray-400"> — select an agent</span>
                )}
              </p>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {selectedUsers.map((uid) => {
                  const u = users.find((x: any) => x.id === uid);
                  if (!u) return null;
                  return (
                    <span
                      key={uid}
                      className="inline-flex items-center gap-1.5 pl-2.5 pr-1.5 py-0.5 text-xs rounded-full bg-blue-50 text-blue-800 border border-blue-200"
                    >
                      {u.name}
                      <button
                        type="button"
                        onClick={() => toggleUser(uid)}
                        className="text-blue-400 hover:text-blue-700 leading-none"
                      >
                        &times;
                      </button>
                    </span>
                  );
                })}
              </div>
            </>
          ) : (
            <p className="text-sm text-gray-400">No users selected</p>
          )}
        </div>

        <button
          type="button"
          onClick={handleAssignment}
          disabled={assigning || !selectedAgent || selectedUsers.length === 0}
          className="flex-shrink-0 px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          {assigning
            ? "Assigning..."
            : selectedUsers.length > 0
              ? `Assign ${selectedUsers.length} user${selectedUsers.length !== 1 ? "s" : ""}`
              : "Assign users"}
        </button>
      </div>

      {/* Toast notification */}
      {toast.show && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg text-sm font-medium shadow-lg transition-all ${toast.type === "success"
              ? "bg-teal-800 text-teal-50"
              : "bg-red-700 text-red-50"
            }`}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}