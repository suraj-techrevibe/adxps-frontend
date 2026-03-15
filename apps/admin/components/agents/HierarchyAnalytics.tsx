"use client";

import { useGetHierarchyStatsQuery } from "@/store/api/agent-api";

interface ModuleStats {
  agents: number;
  users: number;
}

interface HierarchyStats {
  totalAgents: number;
  activeAgents: number;
  inactiveAgents: number;
  moduleBreakdown: {
    EVENTS: ModuleStats;
    TRAVEL: ModuleStats;
    CONSULT: ModuleStats;
    TAXATION: ModuleStats;
  };
}

export function HierarchyAnalytics() {
  const { data, isLoading, error } = useGetHierarchyStatsQuery(
    { refetchOnMountOrArgChange: true },
    {
      refetchOnMountOrArgChange: true,
    }
  );

  const stats = data?.data as HierarchyStats | undefined;
  
  const getModuleStats = (moduleKey: string): ModuleStats => {
    return stats?.moduleBreakdown?.[moduleKey as keyof HierarchyStats["moduleBreakdown"]] || { agents: 0, users: 0 };
  };

  const totalUsersManaged = Object.values(stats?.moduleBreakdown || {}).reduce(
    (total: number, module: any) => total + (module.users || 0),
    0
  );

  const getPercentage = (value: number, total: number) => {
    return total > 0 ? Math.round((value / total) * 100) : 0;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end items-center pr-4 pt-2">
        <div className="text-sm text-gray-500">
          Last updated: {stats ? new Date().toLocaleString() : "Loading..."}
        </div>
      </div>

      {isLoading && (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading statistics...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          Failed to load hierarchy statistics
        </div>
      )}

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Stats Card */}
          <div className="p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Agents</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalAgents}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-blue-600 text-lg">👥</span>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-green-600 font-semibold">{stats.activeAgents}</span>
                <span className="text-gray-600"> Active</span>
              </div>
              <div>
                <span className="text-yellow-600 font-semibold">{stats.inactiveAgents}</span>
                <span className="text-gray-600"> Inactive</span>
              </div>
            </div>
          </div>

          {/* Total Managed Users */}
          <div className="p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Managed Users</p>
                <p className="text-2xl font-bold text-gray-900">{totalUsersManaged}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-green-600 text-lg">👤</span>
              </div>
            </div>
            <div className="mt-4 text-sm text-gray-600">
              Average per agent: {stats.totalAgents > 0 ? Math.round(totalUsersManaged / stats.totalAgents) : 0}
            </div>
          </div>

          {/* Events Module */}
          <div className="p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Events Module</p>
                <p className="text-lg font-semibold text-blue-600">Events</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-blue-600 text-lg">🎫</span>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Agents:</span>
                <span className="font-medium">{getModuleStats("EVENTS").agents}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Users:</span>
                <span className="font-medium">{getModuleStats("EVENTS").users}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Share:</span>
                <span className="font-medium text-blue-600">
                  {getPercentage(getModuleStats("EVENTS").users, totalUsersManaged)}%
                </span>
              </div>
            </div>
          </div>

          {/* Travel Module */}
          <div className="p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Travel Module</p>
                <p className="text-lg font-semibold text-green-600">Travel</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-green-600 text-lg">✈️</span>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Agents:</span>
                <span className="font-medium">{getModuleStats("TRAVEL").agents}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Users:</span>
                <span className="font-medium">{getModuleStats("TRAVEL").users}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Share:</span>
                <span className="font-medium text-green-600">
                  {getPercentage(getModuleStats("TRAVEL").users, totalUsersManaged)}%
                </span>
              </div>
            </div>
          </div>

          {/* Consult Module */}
          <div className="p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Consult Module</p>
                <p className="text-lg font-semibold text-purple-600">Consult</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <span className="text-purple-600 text-lg">💬</span>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Agents:</span>
                <span className="font-medium">{getModuleStats("CONSULT").agents}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Users:</span>
                <span className="font-medium">{getModuleStats("CONSULT").users}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Share:</span>
                <span className="font-medium text-purple-600">
                  {getPercentage(getModuleStats("CONSULT").users, totalUsersManaged)}%
                </span>
              </div>
            </div>
          </div>

          {/* Taxation Module */}
          <div className="p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Taxation Module</p>
                <p className="text-lg font-semibold text-orange-600">Taxation</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <span className="text-orange-600 text-lg">💰</span>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Agents:</span>
                <span className="font-medium">{getModuleStats("TAXATION").agents}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Users:</span>
                <span className="font-medium">{getModuleStats("TAXATION").users}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Share:</span>
                <span className="font-medium text-orange-600">
                  {getPercentage(getModuleStats("TAXATION").users, totalUsersManaged)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Module Distribution Chart */}
      {stats && (
        <div className="p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">User Distribution by Module</h3>
          <div className="space-y-3">
            {Object.entries(stats?.moduleBreakdown).map(([module, data]) => (
              <div key={module} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    module === "EVENTS" ? "bg-blue-500" :
                    module === "TRAVEL" ? "bg-green-500" :
                    module === "CONSULT" ? "bg-purple-500" : "bg-orange-500"
                  }`}></div>
                  <span className="font-medium capitalize">{module}</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        module === "EVENTS" ? "bg-blue-500" :
                        module === "TRAVEL" ? "bg-green-500" :
                        module === "CONSULT" ? "bg-purple-500" : "bg-orange-500"
                      }`}
                      style={{ width: `${getPercentage((data as any).users || 0, totalUsersManaged)}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium w-16 text-right">
                    {(data as any).users || 0} users
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}