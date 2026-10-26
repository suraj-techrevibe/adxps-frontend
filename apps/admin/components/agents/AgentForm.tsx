'use client';

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useCreateAgentMutation } from "@/store/api/agent-api";
import { UserRoleEnum } from "@workspace/types/user";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form";
import { Input } from "@workspace/ui/components/input";
import { PhoneInput } from "@workspace/ui/components/phone-input";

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

export function AgentForm({ open, onOpenChange, onSuccess }: AgentFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createAgent] = useCreateAgentMutation();
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  const closeAlert = () => {
    setShowAlert(false);
    setAlertMessage("");
  };

  const form = useForm<AgentFormData>({
    defaultValues: {
      moduleId: "EVENTS",
      name: "",
      email: "",
      phone: "",
      role: undefined as any, // or set a default if preferred
    },
  });

  const onSubmit = async (data: AgentFormData) => {
    try {
      setIsSubmitting(true);
      await createAgent(data).unwrap();
      setAlertMessage("Agent invitation sent successfully");
      setShowAlert(true);
      form.reset();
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
      <div className="bg-accent rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-xl font-semibold">Invite Agent</h2>
              <p className="text-sm text-muted-foreground mt-1">They will receive a secure link to set their password.</p>
            </div>
          <button
            onClick={() => onOpenChange(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* Module */}
            <FormField
              control={form.control}
              name="moduleId"
              rules={{ required: "Please select a module" }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Module</FormLabel>
                  <FormControl>
                    <select
                      {...field}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="EVENTS">Events</option>
                      <option value="TRAVEL">Travel</option>
                      <option value="CONSULT">Consult</option>
                      <option value="TAXATION">Taxation</option>
                    </select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Name */}
            <FormField
              control={form.control}
              name="name"
              rules={{
                required: "Name is required",
                minLength: { value: 2, message: "Name must be at least 2 characters" },
              }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Email */}
            <FormField
              control={form.control}
              name="email"
              rules={{
                required: "Email is required",
                pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" },
              }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="Enter email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Phone - Now using PhoneInput */}
            <FormField
              control={form.control}
              name="phone"
              rules={{
                required: "Phone is required",
                // You can add more custom validation if needed (e.g., via Zod later)
              }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone</FormLabel>
                  <FormControl>
                    <PhoneInput
                      value={field.value}
                      onChange={field.onChange}
                      placeholder="Enter phone number"
                      defaultCountry="AU"
                      className="w-full"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Role */}
            <FormField
              control={form.control}
              name="role"
              rules={{ required: "Please select a role" }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Role</FormLabel>
                  <FormControl>
                    <select
                      {...field}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select role</option>
                      <option value="EVENTS_AGENT">Events Agent</option>
                      <option value="TRAVEL_AGENT">Travel Agent</option>
                      <option value="CONSULT_AGENT">Consult Agent</option>
                      <option value="TAXATION_AGENT">Taxation Agent</option>
                    </select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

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
                className="px-4 py-2 border rounded-md border-blue-600 text-blue-600 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
              >
                {isSubmitting ? "Sending invite..." : "Invite Agent"}
              </button>
            </div>
          </form>
        </Form>
      </div>

      {/* Alert Dialog */}
      {showAlert && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/30 backdrop-blur-sm">
          <div className="bg-accent rounded-lg p-6 w-full max-w-md">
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
