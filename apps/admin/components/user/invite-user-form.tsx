"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2Icon, MailPlusIcon } from "lucide-react";

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form";
import { Input } from "@workspace/ui/components/input";
import { PhoneInput, isValidPhoneNumber } from "@workspace/ui/components/phone-input";
import { Button } from "@workspace/ui/components/button";
import { toast } from "@workspace/ui/components/sonner";
import { ApiErrorResponse } from "@workspace/types/response";
import { UserRoleEnum } from "@workspace/types/user";

import { useGetRolesQuery } from "@/store/api/role-api";
import { useInviteUserMutation, useLazySearchUsersQuery } from "@/store/api/user-api";
import { useAppSelector } from "@/hooks/use-app-selector";
import { isAgentRole } from "@workspace/types/user";

// Keep invitation UI changes scoped to the admin deployment module.
const inviteUserSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().min(1, "Phone number is required").refine(isValidPhoneNumber, "Enter a valid phone number"),
  role: z.string().min(1, "Select a role"),
});

type InviteUserValues = z.infer<typeof inviteUserSchema>;

export function InviteUserForm({ agentOnly = false }: { agentOnly?: boolean }) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { data: rolesData, isLoading: rolesLoading, isError: rolesError } = useGetRolesQuery("limit=100");
  const [inviteUser] = useInviteUserMutation();
  const [searchUsers] = useLazySearchUsersQuery();
  const inviter = useAppSelector((state) => state.profile.info);
  // Agents only ever invite their own clients, so the picker is locked to the
  // plain USER role and the linkage is spelled out below the form.
  const isAgentInviter = isAgentRole(inviter?.role);
  const isAgentInvitation = agentOnly && !isAgentInviter;
  const roles = useMemo(() => {
    const names = rolesData?.results?.map((role: { name: string }) => role.name) ?? [];
    // A client is always a plain USER — no need to wait on the roles fetch.
    if (isAgentInviter) return [UserRoleEnum.USER];
    if (isAgentInvitation) return names.filter((role) => /(?:^|_)AGENT$/.test(role));
    return names.filter((role) => role !== UserRoleEnum.USER && role !== UserRoleEnum.SUPER_ADMIN);
  }, [rolesData, isAgentInviter, isAgentInvitation]);

  const form = useForm<InviteUserValues>({
    resolver: zodResolver(inviteUserSchema),
    // Agents only ever invite clients, so the role is fixed up front.
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      role: isAgentInviter ? UserRoleEnum.USER : isAgentInvitation ? UserRoleEnum.AGENT : "",
    },
  });

  async function onSubmit(values: InviteUserValues) {
    setIsSubmitting(true);
    try {
      const existingUsers = await searchUsers(values.email).unwrap();
      if (existingUsers.some((user) => user.email.toLowerCase() === values.email.toLowerCase())) {
        form.setError("email", { type: "manual", message: "An account with this email already exists." });
        return;
      }
      await inviteUser(values).unwrap();
      toast.success("Invitation sent", {
        description: `A password setup link was sent to ${values.email}.`,
      });
      // Agents have no access to `/users` (no GET_USERS), so send them back
      // to their own client list instead.
      router.push(isAgentInviter ? "/my-clients" : "/users");
    } catch (error: unknown) {
      const message =
        typeof error === "object" && error !== null && "data" in error
          ? (error.data as ApiErrorResponse["data"])?.message
          : undefined;
      toast.error(message ?? "Unable to send invitation");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid gap-5 md:grid-cols-2">
          <FormField control={form.control} name="name" render={({ field }) => (
            <FormItem>
              <FormLabel>Full name</FormLabel>
              <FormControl><Input placeholder="Alex Morgan" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="email" render={({ field }) => (
            <FormItem>
              <FormLabel>Email address</FormLabel>
              <FormControl><Input type="email" placeholder="alex@example.com" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="phone" render={({ field }) => (
            <FormItem>
              <FormLabel>Phone number</FormLabel>
              <FormControl>
                <PhoneInput
                  value={field.value || undefined}
                  onChange={field.onChange}
                  placeholder="Enter phone number"
                  defaultCountry="AU"
                  className="w-full"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="role" render={({ field }) => (
            <FormItem>
              <FormLabel>{isAgentInviter ? "Account type" : isAgentInvitation ? "Agent role" : "RBAC role"}</FormLabel>
              <FormControl>
                <select {...field} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" disabled={isAgentInviter}>
                  {!isAgentInviter ? <option value="">Select a role</option> : null}
                  {roles.map((role) => (
                    <option value={role} key={role}>
                      {isAgentInviter ? "Client (standard user)" : role.replaceAll("_", " ")}
                    </option>
                  ))}
                </select>
              </FormControl>
              <FormDescription>
                {rolesError
                  ? "Roles could not be loaded. Retry the page before inviting a user."
                  : isAgentInviter
                    ? "Clients get a standard account with no admin access."
                    : isAgentInvitation
                      ? "The new agent will start pending until activated."
                      : "Permissions come from the selected role."}
              </FormDescription>
              <FormMessage />
            </FormItem>
          )} />
        </div>
        <div className="rounded-lg border bg-muted/30 p-4 text-sm text-muted-foreground">
          The invitee will receive a secure link to create their password. Their account is activated only after the link is completed.
        </div>
        <div className="flex justify-end gap-3">
          <Button type="button" variant="outline" onClick={() => router.push(isAgentInviter ? "/my-clients" : agentOnly ? "/agents" : "/users")} disabled={isSubmitting}>Cancel</Button>
          <Button type="submit" disabled={isSubmitting || rolesLoading || rolesError || roles.length === 0}>
            {isSubmitting ? <Loader2Icon className="mr-2 size-4 animate-spin" /> : <MailPlusIcon className="mr-2 size-4" />}
            Send invitation
          </Button>
        </div>
      </form>
    </Form>
  );
}
