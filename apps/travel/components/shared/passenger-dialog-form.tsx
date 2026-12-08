"use client";

import React from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog";
import { Input } from "@workspace/ui/components/input";
import { Button } from "@workspace/ui/components/button";
import { ScrollArea } from "@workspace/ui/components/scroll-area";

import {
  passengerFormSchema,
  PassengerFormValues,
} from "@/schemas/passenger-form";

const DEFAULT_VALUES = {
  adults: [],
  children: [],
  infants: [],
};

type PassengerDialogFormProps = {
  isDialogOpen: boolean;
  defaultValues?: PassengerFormValues;
  handleChangeDialog: (value: boolean) => void;
  handleSavePassengersInfo: (value: PassengerFormValues) => void;
};

export function PassengerDialogForm({
  isDialogOpen,
  defaultValues = DEFAULT_VALUES,
  handleChangeDialog,
  handleSavePassengersInfo,
}: PassengerDialogFormProps) {
  const form = useForm<PassengerFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(passengerFormSchema),
    defaultValues,
  });

  const {
    fields: adultFields,
    append: adultAppend,
    remove: adultRemove,
  } = useFieldArray({
    name: "adults",
    control: form.control,
  });
  const {
    fields: childrenFields,
    append: childrenAppend,
    remove: childrenRemove,
  } = useFieldArray({
    name: "children",
    control: form.control,
  });
  const {
    fields: infantFields,
    append: infantAppend,
    remove: infantRemove,
  } = useFieldArray({
    name: "infants",
    control: form.control,
  });

  async function handleSaveButton() {
    const isFormValid = await form.trigger();

    if (isFormValid) {
      const formValues = form.getValues();
      handleSavePassengersInfo(formValues);
      handleChangeDialog(false);
    }
  }

  const defaultValuesRef = React.useRef(defaultValues);
  defaultValuesRef.current = defaultValues;

  React.useEffect(() => {
    if (isDialogOpen) {
      form.setValue("adults", defaultValuesRef.current.adults);
      form.setValue("children", defaultValuesRef.current.children);
      form.setValue("infants", defaultValuesRef.current.infants);
    }
  }, [isDialogOpen, form]);

  return (
    <Dialog open={isDialogOpen} onOpenChange={handleChangeDialog}>
      <DialogContent>
        <Form {...form}>
          <DialogHeader>
            <DialogTitle>Passengers</DialogTitle>
            <DialogDescription>
              Specify the complete list of passengers by providing details for
              adults, children, and infants.
            </DialogDescription>
          </DialogHeader>

          <ScrollArea className="max-h-72">
            <div className="grid gap-4 pr-3">
              <div className="space-y-2">
                <div className="flex flex-col gap-0.5">
                  <FormLabel>Total adults</FormLabel>
                  <FormDescription>
                    List all other adults excluding yourself
                  </FormDescription>
                </div>

                {adultFields.map((field, index) => (
                  <FormField
                    control={form.control}
                    key={field.id}
                    name={`adults.${index}.fullName`}
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input
                            {...field}
                            className="w-full"
                            placeholder="Enter full name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ))}

                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => adultAppend({ fullName: "" })}
                  >
                    Add
                  </Button>
                  {
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className={`${adultFields.length < 1 && "sr-only"}`}
                      onClick={() => adultRemove(adultFields.length - 1)}
                    >
                      Remove
                    </Button>
                  }
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex flex-col gap-0.5">
                  <FormLabel>Total children</FormLabel>
                  <FormDescription>
                    List children aged 2–11, if there are any
                  </FormDescription>
                </div>

                {childrenFields.map((field, index) => (
                  <FormField
                    control={form.control}
                    key={field.id}
                    name={`children.${index}.fullName`}
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input
                            {...field}
                            className="w-full"
                            placeholder="Enter full name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ))}

                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => childrenAppend({ fullName: "" })}
                  >
                    Add
                  </Button>
                  {
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className={`${childrenFields.length < 1 && "sr-only"}`}
                      onClick={() => childrenRemove(adultFields.length - 1)}
                    >
                      Remove
                    </Button>
                  }
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex flex-col gap-0.5">
                  <FormLabel>Total infants</FormLabel>
                  <FormDescription>
                    List infants aged under 2 years, if there are any
                  </FormDescription>
                </div>

                {infantFields.map((field, index) => (
                  <FormField
                    control={form.control}
                    key={field.id}
                    name={`infants.${index}.fullName`}
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input
                            {...field}
                            className="w-full"
                            placeholder="Enter full name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ))}

                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => infantAppend({ fullName: "" })}
                  >
                    Add
                  </Button>
                  {
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className={`${infantFields.length < 1 && "sr-only"}`}
                      onClick={() => infantRemove(adultFields.length - 1)}
                    >
                      Remove
                    </Button>
                  }
                </div>
              </div>
            </div>
          </ScrollArea>

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button type="button" onClick={handleSaveButton}>
              Save
            </Button>
          </DialogFooter>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
