import { useState } from "react";
import { useGetProfileQuery } from "@/store/api/user-api";
import { useGetMyManagedUsersQuery } from "@/store/api/user-api";
import { AgentReferralWorkspace } from "@/components/agents/AgentReferralWorkspace";

export function AgentDashboard() {
  const { data, isLoading: profileLoading } = useGetProfileQuery();
  const [page, setPage] = useState(1);

  const profile = data as any || null;
  
  const { data: managedUsers, isLoading: usersLoading, error: usersError } = useGetMyManagedUsersQuery({
    page,
    limit: 10
  }, {
    skip: !profile || !profile.role.startsWith("AGENT_")
  });

  const users = managedUsers?.results || [];
  const total = (managedUsers as any)?.total || 0;
  const totalPages = managedUsers?.totalPages || 1;

  if (profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // If user is not an agent, show a message
  if (profile && !profile.role.startsWith("AGENT_")) {
    return (
      <div className="min-h-screen py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Agent Dashboard</h1>
            <p className="text-gray-600">
              This dashboard is only available for agents. Your current role is: <strong>{profile.role}</strong>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Agent Dashboard</h1>
            <p className="text-gray-600 mt-1">
              Welcome, {profile?.name} | Module: {profile?.moduleId || "Not assigned"}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Agent ID: {profile?.id}</p>
            <p className="text-sm text-gray-500">Status: {profile?.agentStatus}</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Managed Users</h3>
            <p className="text-3xl font-bold text-blue-600">{total}</p>
            <p className="text-sm text-gray-500 mt-1">Users managed by you</p>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Module</h3>
            <p className="text-3xl font-bold text-green-600">{profile?.moduleId || "Not assigned"}</p>
            <p className="text-sm text-gray-500 mt-1">Your assigned module</p>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Status</h3>
            <p className="text-3xl font-bold text-yellow-600">{profile?.agentStatus}</p>
            <p className="text-sm text-gray-500 mt-1">Account status</p>
          </div>
        </div>

        <AgentReferralWorkspace />

        {/* Managed Users Table */}
        <div className="bg-white rounded-lg shadow">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              <button className="py-4 px-1 border-b-2 border-blue-500 font-medium text-blue-600">
                Managed Users
              </button>
            </nav>
          </div>
          
          <div className="p-6">
            {usersLoading && <div className="text-center py-4">Loading users...</div>}
            
            {usersError && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                Failed to load managed users
              </div>
            )}

            {users && users.length > 0 ? (
              <div className="rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead>
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Phone
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {users.map((user: any) => (
                      <tr key={user.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">
                            {user.name}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500">{user.email}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500">{user.phone}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                            {user.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              !usersLoading && !usersError && (
                <div className="shadow rounded-lg p-6 text-center">
                  <p className="text-gray-500">No users are currently managed by you</p>
                </div>
              )
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-between items-center mt-4">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <span className="text-sm text-gray-500">
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
