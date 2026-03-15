'use client';

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useCreateAgentMutation } from "@/store/api/agent-api";
import { UserRoleEnum } from "@workspace/types/user";

interface AgentFormData {
  moduleId: string;
  name: string;
  email: string;
  phone: string;
  role: UserRoleEnum;
}

interface AgentFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

type CreateAgentResponse = {
  message: string;
  data: any;
};

export function AgentForm({ open, onOpenChange, onSuccess }: AgentFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createAgent] = useCreateAgentMutation();
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  const closeAlert = () => {
    setShowAlert(false);
    setAlertMessage("");
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AgentFormData>({
    defaultValues: {
      moduleId: "EVENTS",
      name: "",
      email: "",
      phone: "",
    },
  });

  const onSubmit = async (data: AgentFormData) => {
      try {
      setIsSubmitting(true);
      await createAgent(data).unwrap();
      setAlertMessage("Agent created successfully");
      setShowAlert(true);
      reset();
      onOpenChange(false);
      onSuccess?.();
    } catch (error: any) {
      setAlertMessage(error?.data?.message || "Failed to create agent");
      setShowAlert(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/30 backdrop-blur-sm">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Create Agent</h2>
          <button
            onClick={() => onOpenChange(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Module
            </label>
            <select
              {...register("moduleId", { required: "Please select a module" })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="EVENTS">Events</option>
              <option value="TRAVEL">Travel</option>
              <option value="CONSULT">Consult</option>
              <option value="TAXATION">Taxation</option>
            </select>
            {errors.moduleId && (
              <p className="text-red-500 text-sm mt-1">{errors.moduleId.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              {...register("name", { 
                required: "Name is required",
                minLength: { value: 2, message: "Name must be at least 2 characters" }
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Agent name"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              {...register("email", { 
                required: "Email is required",
                pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" }
              })}
              type="email"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="agent@example.com"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone
            </label>
            <input
              {...register("phone", { 
                required: "Phone is required",
                minLength: { value: 10, message: "Phone number must be at least 10 digits" }
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="+977-980-000-0000"
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Role
            </label>
            <select
              {...register("role", { required: "Please select a role" })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="EVENTS_AGENT">Events Agent</option>
              <option value="TRAVEL_AGENT">Travel Agent</option>
              <option value="CONSULT_AGENT">Consult Agent</option>
              <option value="TAXATION_AGENT">Taxation Agent</option>
            </select>
            {errors.role && (
              <p className="text-red-500 text-sm mt-1">{errors.role.message}</p>
            )}
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 border rounded-md border-blue-600 text-blue-600 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              {isSubmitting ? "Creating..." : "Create Agent"}
            </button>
          </div>
        </form>
      </div>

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
    </div>
  );
}