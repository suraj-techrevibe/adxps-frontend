'use client';

import { useState } from "react";
import { UserRoleEnum } from "@workspace/types/user";
import { AccessControlLayout } from "@/components/layout/access-control-layout";
import { AgentForm } from "@/components/agents/AgentForm";
import { AgentList } from "@/components/agents/AgentList";
import { HierarchyAnalytics } from "@/components/agents/HierarchyAnalytics";

export default function AnalyticsPage() {
  const [showCreateAgent, setShowCreateAgent] = useState(false);
  const [selectedModule, setSelectedModule] = useState("");

  return (
    <AccessControlLayout
      allowedRoles={[
        UserRoleEnum.ADMIN,
        UserRoleEnum.SUPER_ADMIN,
      ]}
    >
      <div className="min-h-screen">
        <div className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Agent Management</h1>
                <p className="text-gray-600 mt-1">
                  Manage agents, assign users, and monitor hierarchy analytics
                </p>
              </div>
              <button
                onClick={() => setShowCreateAgent(true)}
                className="px-4 py-2 rounded-md border border-blue-600 text-blue-600 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Create Agent
              </button>
            </div>
            <HierarchyAnalytics />
            
            {/* Agent Management Tabs */}
            <div className="rounded-lg shadow-2xl mt-6">
              <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8 px-6">
                  <button className="py-4 px-1 border-b-2 border-blue-500 font-medium text-blue-600">
                    Agent List
                  </button>
                  <div className="ml-auto flex items-center">
                    <select
                      value={selectedModule}
                      onChange={(e) => setSelectedModule(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">All Modules</option>
                      <option value="EVENTS">Events</option>
                      <option value="TRAVEL">Travel</option>
                      <option value="CONSULT">Consult</option>
                      <option value="TAXATION">Taxation</option>
                    </select>
                  </div>
                </nav>
              </div>
              
              <div className="p-6">
                <AgentList moduleId={selectedModule} />
              </div>
            </div>

          </div>
        </div>
        {/* Create Agent Modal */}
        <AgentForm
          open={showCreateAgent}
          onOpenChange={setShowCreateAgent}
          onSuccess={() => {
            // Refresh data if needed
          }}
        />
      </div>
    </AccessControlLayout>
  );
}
