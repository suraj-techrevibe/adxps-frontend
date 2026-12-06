"use client";

import Link from "next/link";
import { FilePenLineIcon, SearchIcon } from "lucide-react";
import { format } from "date-fns";
import { useMemo, useState } from "react";
import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import { Card, CardContent } from "@workspace/ui/components/card";
import { Input } from "@workspace/ui/components/input";
import { Spinner } from "@workspace/ui/components/spinner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table";
import {
  ContentScopeEnum,
  SiteContent,
  SiteContentTypeEnum,
} from "@workspace/types/site-content";
import { useGetSiteContentsQuery } from "@/store/api/site-content-api";
import {
  scopeDomain,
  scopeLabel,
  SITE_CONTENT_SCOPES,
  SITE_CONTENT_TYPES,
  typeLabel,
} from "@/components/site-content/site-content-utils";

type SiteContentRow = {
  scope: ContentScopeEnum;
  type: SiteContentTypeEnum;
  document?: SiteContent;
};

export function SiteContentManager() {
  const [search, setSearch] = useState("");
  const [scopeFilter, setScopeFilter] = useState("ALL");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const { data, isLoading, isError } = useGetSiteContentsQuery({ limit: 100 });

  const rows = useMemo(() => {
    const contentMap = new Map<string, SiteContent>();
    data?.results.forEach((document) => {
      contentMap.set(`${document.scope}|${document.type}`, document);
    });

    return SITE_CONTENT_SCOPES.flatMap((scope) =>
      SITE_CONTENT_TYPES.map((type) => ({
        scope,
        type,
        document: contentMap.get(`${scope}|${type}`),
      })),
    ).filter((row) => {
      if (
        row.type === SiteContentTypeEnum.CHATBOT_ICON &&
        row.scope !== ContentScopeEnum.CORE
      ) {
        return false;
      }
      const matchesScope = scopeFilter === "ALL" || row.scope === scopeFilter;
      const matchesType = typeFilter === "ALL" || row.type === typeFilter;
      const text =
        `${scopeLabel(row.scope)} ${scopeDomain(row.scope)} ${typeLabel(row.type)} ${row.document?.title ?? ""}`.toLowerCase();
      return (
        matchesScope &&
        matchesType &&
        text.includes(search.trim().toLowerCase())
      );
    });
  }, [data?.results, scopeFilter, search, typeFilter]);

  if (isLoading)
    return (
      <div className="flex justify-center py-16">
        <Spinner />
      </div>
    );

  if (isError) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-sm text-muted-foreground">
          Could not load site content. Please refresh and try again.
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row w-full  justify-between items-center ">
        <div className="relative flex-1">
          <SearchIcon className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search documents or sites..."
            className="pl-9"
          />
        </div>
        <Select value={scopeFilter} onValueChange={setScopeFilter}>
          <SelectTrigger className="w-full sm:w-52">
            <SelectValue placeholder="All sites" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All sites</SelectItem>
            {SITE_CONTENT_SCOPES.map((scope) => (
              <SelectItem key={scope} value={scope}>
                {scopeLabel(scope)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-full sm:w-52">
            <SelectValue placeholder="All document types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All document types</SelectItem>
            {SITE_CONTENT_TYPES.map((type) => (
              <SelectItem key={type} value={type}>
                {typeLabel(type)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Site</TableHead>
                <TableHead>Document</TableHead>
                <TableHead className="hidden md:table-cell">
                  Effective date
                </TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-28 text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-28 text-center text-muted-foreground"
                  >
                    No documents match your filters.
                  </TableCell>
                </TableRow>
              ) : (
                rows.map((row) => (
                  <SiteContentTableRow
                    key={`${row.scope}|${row.type}`}
                    row={row}
                  />
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function SiteContentTableRow({ row }: { row: SiteContentRow }) {
  const effectiveDate = row.document?.effectiveDate;
  return (
    <TableRow>
      <TableCell>
        <p className="font-medium">{scopeLabel(row.scope)}</p>
        <p className="text-xs text-muted-foreground">
          {scopeDomain(row.scope)}
        </p>
      </TableCell>
      <TableCell>
        <p className="font-medium">{typeLabel(row.type)}</p>
        <p className="text-xs text-muted-foreground">
          {row.document?.title || "Not configured"}
        </p>
      </TableCell>
      <TableCell className="hidden text-muted-foreground md:table-cell">
        {effectiveDate ? format(new Date(effectiveDate), "PP") : "—"}
      </TableCell>
      <TableCell>
        {row.document ? (
          <Badge variant={row.document.isPublished ? "default" : "secondary"}>
            {row.document.isPublished ? "Published" : "Unpublished"}
          </Badge>
        ) : (
          <Badge variant="outline">Not configured</Badge>
        )}
      </TableCell>
      <TableCell className="text-right">
        <Button asChild size="sm" variant="outline">
          <Link
            href={`/site-content/${row.scope}/${row.type}`}
            prefetch={false}
          >
            <FilePenLineIcon className="size-3.5" /> Edit
          </Link>
        </Button>
      </TableCell>
    </TableRow>
  );
}
