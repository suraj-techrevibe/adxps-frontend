import { GripIcon } from "lucide-react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/popover";
import { Button } from "@workspace/ui/components/button";

type DomainNavigationPopoverProps = {
  domainNavItems: Array<{
    id: string;
    title: string;
    avatar: string;
    url: string;
  }>;
};

export function DomainNavigationPopover({
  domainNavItems,
}: DomainNavigationPopoverProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button size="icon" variant="ghost">
          <GripIcon className="size-6" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-70">
        <div className="grid grid-cols-2 gap-1">
          {domainNavItems.map((item) => {
            return (
              <a
                key={item.id}
                href={item.url}
                className="flex flex-col gap-2 items-center hover:bg-accent px-1 py-2 rounded-md"
              >
                <img
                  src={item.avatar}
                  alt={`${item.avatar}-logo`}
                  className="h-9 w-auto object-cover"
                />
                <p className="text-sm font-medium text-center">{item.title}</p>
              </a>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}
