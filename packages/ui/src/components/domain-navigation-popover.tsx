import { GripIcon } from "lucide-react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/popover";
import { Button } from "@workspace/ui/components/button";

const domains = [
  {
    id: "domain-1",
    title: "AD Express",
    avatar:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNtJjbFMWQV3HATceW7Uf05v1CSaNu9wmoPsFg",
    url: process.env.NEXT_PUBLIC_DOMAIN_CORE!,
  },

  {
    id: "domain-2",
    title: "AD Travel",
    avatar:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNLrzKMJ9c9esV7rxhb30JdIvutYKFjf5wqTaR",
    url: process.env.NEXT_PUBLIC_DOMAIN_TRAVEL!,
  },

  {
    id: "domain-3",
    title: "AD Consult",
    avatar:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNhcQ68Cp3B2OFvNa4VC7UEWMchizoJmIApluR",
    url: process.env.NEXT_PUBLIC_DOMAIN_CONSULT!,
  },

  {
    id: "domain-4",
    title: "AD Tax",
    avatar:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRN0FH94znVdF8GQs6p1hBtMnlVyHgYjcm2PXRK",
    url: process.env.NEXT_PUBLIC_DOMAIN_TAX!,
  },

  {
    id: "domain-5",
    title: "AD Remit",
    avatar:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNRMGrWvxLvaDgkG568NrxUbO213t4JwEqMRTm",
    url: process.env.NEXT_PUBLIC_DOMAIN_REMIT!,
  },

  {
    id: "domain-6",
    title: "AD Event",
    avatar:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNn0OGrydWE5botg386TuMpDnq4RSdw0xzfXZN",
    url: process.env.NEXT_PUBLIC_DOMAIN_EVENT!,
  },

  {
    id: "domain-7",
    title: "Techrevibe",
    avatar:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNNL2Vf5gGGuRJ2F1rPgak79hdq8CYnljmcbx3",
    url: process.env.NEXT_PUBLIC_DOMAIN_IT!,
  },
];

export function DomainNavigationPopover() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button size="icon" variant="ghost">
          <GripIcon className="size-6" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-70">
        <div className="grid grid-cols-2 gap-1">
          {domains.map((item) => {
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
