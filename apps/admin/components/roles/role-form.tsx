"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "@workspace/ui/components/sonner";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form";
import { Input } from "@workspace/ui/components/input";
import { Textarea } from "@workspace/ui/components/textarea";
import { Button } from "@workspace/ui/components/button";
import { Checkbox } from "@workspace/ui/components/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@workspace/ui/components/card";
import { ScrollArea } from "@workspace/ui/components/scroll-area";
import { Separator } from "@workspace/ui/components/separator";

import {
  useCreateRoleMutation,
  useUpdateRoleMutation,
  useGetRoleMetadataQuery,
  type AdminRole,
} from "@/store/api/role-api";

const roleFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  description: z.string().optional(),
  permissions: z.array(z.string()),
  modules: z.array(z.string()),
});

type RoleFormValues = z.infer<typeof roleFormSchema>;

interface RoleFormProps {
  initialData?: AdminRole;
  roleId?: string;
}

export function RoleForm({ initialData, roleId }: RoleFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { data: metadata, isLoading: isLoadingMetadata } = useGetRoleMetadataQuery();
  const [createRole] = useCreateRoleMutation();
  const [updateRole] = useUpdateRoleMutation();

  const form = useForm<RoleFormValues>({
    resolver: zodResolver(roleFormSchema),
    defaultValues: {
      name: initialData?.name ?? "",
      description: initialData?.description ?? "",
      permissions: initialData?.permissions ?? [],
      modules: initialData?.modules ?? [],
    },
  });

  const onSubmit = async (values: RoleFormValues) => {
    try {
      setIsSubmitting(true);
      if (roleId) {
        await updateRole({ id: roleId, body: values }).unwrap();
        toast.success("Role updated successfully");
      } else {
        await createRole(values).unwrap();
        toast.success("Role created successfully");
      }
      router.push("/roles");
      router.refresh();
    } catch (error: unknown) {
      const message =
        typeof error === "object" &&
        error !== null &&
        "data" in error &&
        typeof (error as { data?: { message?: unknown } }).data?.message === "string"
          ? (error as { data: { message: string } }).data.message
          : undefined;
      toast.error(message || "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoadingMetadata) {
    return <div>Loading form...</div>;
  }

  const permissions = metadata?.permissions || [];
  const modules = metadata?.modules || [];

  // Simple grouping logic for permissions
  const groupedPermissions: Record<string, string[]> = {
    "User Management": permissions.filter((p: string) => p.includes("USER")),
    "Taxation": permissions.filter((p: string) => p.includes("TAX")),
    "Travel": permissions.filter((p: string) => p.includes("TRAVEL")),
    "Consult": permissions.filter((p: string) => p.includes("CONSULT")),
    "Events": permissions.filter((p: string) => p.includes("EVENT")),
    "Others": permissions.filter((p: string) => 
      !p.includes("USER") && !p.includes("TAX") &&
      !p.includes("TRAVEL") && !p.includes("CONSULT") && !p.includes("EVENT")
    ),
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Role Information</CardTitle>
            <CardDescription>Define the basic details of the role.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField<RoleFormValues, "name">
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Role Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Regional Manager" {...field} disabled={initialData?.isStatic} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField<RoleFormValues, "description">
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Describe what this role does..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="h-fit">
            <CardHeader>
              <CardTitle>Module Access</CardTitle>
              <CardDescription>Select which modules this role can access.</CardDescription>
            </CardHeader>
            <CardContent>
              <FormField<RoleFormValues, "modules">
                control={form.control}
                name="modules"
                render={() => (
                  <FormItem className="space-y-4">
                    {modules.map((module: string) => (
                      <FormField<RoleFormValues, "modules">
                        key={module}
                        control={form.control}
                        name="modules"
                        render={({ field }) => {
                          return (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(module)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([...field.value, module])
                                      : field.onChange(field.value?.filter((value) => value !== module));
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal uppercase cursor-pointer">
                                {module}
                              </FormLabel>
                            </FormItem>
                          );
                        }}
                      />
                    ))}
                    {modules.length === 0 && <p className="text-sm text-muted-foreground">No modules available.</p>}
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Permissions</CardTitle>
              <CardDescription>Granular control over what actions this role can perform.</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px] pr-4">
                <div className="space-y-6">
                  {Object.entries(groupedPermissions).map(([group, groupPermissions]) => (
                    groupPermissions.length > 0 && (
                      <div key={group} className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-semibold text-primary">{group}</h4>
                          <Button 
                            type="button" 
                            variant="ghost" 
                            size="sm" 
                            className="h-7 text-[10px]"
                            onClick={() => {
                              const currentValues = form.getValues("permissions");
                              const allInGroup = groupPermissions.every(p => currentValues.includes(p));
                              if (allInGroup) {
                                form.setValue("permissions", currentValues.filter(p => !groupPermissions.includes(p)));
                              } else {
                                const newValues = Array.from(new Set([...currentValues, ...groupPermissions]));
                                form.setValue("permissions", newValues);
                              }
                            }}
                          >
                            Toggle Group
                          </Button>
                        </div>
                        <div className="grid grid-cols-1 gap-2">
                          {groupPermissions.map((permission: string) => (
                            <FormField<RoleFormValues, "permissions">
                              key={permission}
                              control={form.control}
                              name="permissions"
                              render={({ field }) => {
                                return (
                                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 p-1 hover:bg-accent/50 rounded-sm">
                                    <FormControl>
                                      <Checkbox
                                        checked={field.value?.includes(permission)}
                                        onCheckedChange={(checked) => {
                                          return checked
                                            ? field.onChange([...field.value, permission])
                                            : field.onChange(field.value?.filter((value) => value !== permission));
                                        }}
                                      />
                                    </FormControl>
                                    <FormLabel className="text-xs font-normal cursor-pointer leading-tight">
                                      {permission.replace(/_/g, " ")}
                                    </FormLabel>
                                  </FormItem>
                                );
                              }}
                            />
                          ))}
                        </div>
                        <Separator className="mt-4" />
                      </div>
                    )
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-end gap-4">
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : roleId ? "Update Role" : "Create Role"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
