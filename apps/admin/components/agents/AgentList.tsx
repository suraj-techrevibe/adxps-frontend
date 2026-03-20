import { useState } from "react";
import { useGetManagedUsersByAgentQuery } from "@/store/api/user-api";
import { useGetAgentsByAdminQuery, useUpdateAgentStatusMutation } from "@/store/api/agent-api";

interface AgentListProps {
  moduleId?: string;
}

export function AgentList({ moduleId }: AgentListProps) {
  const { data, isLoading, error } = useGetAgentsByAdminQuery({
    moduleId: moduleId || "",
    page: 1,
    limit: 100,
  }, {
    skip: false // Always fetch, even when moduleId changes
  });
  const agents = data?.data?.agents || [];

  // Fetch managed user counts for each agent
  const agentUserCounts = agents.reduce((acc: Record<string, any>, agent: any) => {
    acc[agent.id] = useGetManagedUsersByAgentQuery({
      agentId: agent.id,
      page: 1,
      limit: 1
    }, {
      skip: !agent.id
    });
    return acc;
  }, {});

  const [updateAgentStatus] = useUpdateAgentStatusMutation();
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  const handleStatusChange = async (agentId: string, newStatus: string) => {
    try {
      await updateAgentStatus({ agentId, status: newStatus as any }).unwrap();
      setAlertMessage("Agent status updated successfully");
      setShowAlert(true);
    } catch (error) {
      setAlertMessage("Failed to update agent status");
      setShowAlert(true);
    }
  };

  const closeAlert = () => {
    setShowAlert(false);
    setAlertMessage("");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ACTIVE":
        return "bg-green-100 text-green-800";
      case "INACTIVE":
        return "bg-yellow-100 text-yellow-800";
      case "PENDING":
        return "bg-blue-100 text-blue-800";
      case "TERMINATED":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getModuleDisplayName = (module: string) => {
    switch (module) {
      case "EVENTS": return "Events";
      case "TRAVEL": return "Travel";
      case "CONSULT": return "Consult";
      case "TAXATION": return "Taxation";
      default: return module;
    }
  };

  return (
    <div className="space-y-4">

      {isLoading && <div className="text-center py-4">Loading agents...</div>}
      
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          Failed to load agents
        </div>
      )}

      {/* Alert Dialog */}
      {showAlert && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/30 backdrop-blur-sm">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Notification</h3>
              <button
                onClick={closeAlert}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            <p className="text-gray-600 mb-4">{alertMessage}</p>
            <div className="flex justify-end">
              <button
                onClick={closeAlert}
                className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      {agents && (agents as any)?.length > 0 ? (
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
                  Module
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Managed Users
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {(agents as any).map((agent: any) => (
                <tr key={agent.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {agent.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">{agent.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                      {getModuleDisplayName(agent.moduleId)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-purple-100 text-purple-800">
                      {agentUserCounts[agent.id]?.data?.total || 0} users
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(agent.agentStatus)}`}>
                      {agent.agentStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <select
                      value={agent.agentStatus}
                      onChange={(e) => handleStatusChange(agent.id, e.target.value)}
                      className="px-2 py-1 border border-gray-300 rounded text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="ACTIVE">Active</option>
                      <option value="INACTIVE">Inactive</option>
                      <option value="PENDING">Pending</option>
                      <option value="TERMINATED">Terminated</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        !isLoading && !error && (
          <div className="shadow rounded-lg p-6 text-center">
            <p className="text-gray-500">No agents found</p>
          </div>
        )
      )}
    </div>
  );
}