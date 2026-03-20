'use client';

import { useState } from "react";
import { UserRoleEnum } from "@workspace/types/user";
import { AccessControlLayout } from "@/components/layout/access-control-layout";
import { AgentForm } from "@/components/agents/AgentForm";
import { UserAssignment } from "@/components/agents/UserAssignment";

export default function AgentsPage() {
  const [showCreateAgent, setShowCreateAgent] = useState(false);

  return (
    <AccessControlLayout
      allowedRoles={[
        UserRoleEnum.ADMIN,
        UserRoleEnum.SUPER_ADMIN,
      ]}
    >
      <div className="container mx-auto px-4 py-6 space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Agent Management</h1>
            <p className="text-gray-600 mt-1">
              Assign users to agents and manage agent relationships
            </p>
          </div>
          <button
            onClick={() => setShowCreateAgent(true)}
            className="px-4 py-2 rounded-md border border-blue-600 text-blue-600 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Create Agent
          </button>
        </div>

        {/* User Assignment */}
        <div className="rounded-lg shadow-2xl">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              <button className="py-4 px-1 border-b-2 border-blue-500 font-medium text-blue-600">
                Assign User to Agent
              </button>
            </nav>
          </div>
          
          <div className="p-6">
            <UserAssignment />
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
