"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { RefreshCwIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const targets = {
  ios: "https://apps.apple.com/np/app/ad-remit/id6745160031",
  android:
    "https://play.google.com/store/apps/details?id=com.xpress.ad&pcampaignid=web_share&pli=1",
  desktop: "https://adremit.com.au",
};

export function RemitRedirection() {
  const router = useRouter();

  React.useEffect(() => {
    const userAgent = navigator.userAgent;
    const isIOS = /iPad|iPhone|iPod/.test(userAgent);
    const isAndroid = /Android/i.test(userAgent);

    if (isIOS) {
      router.replace(targets.ios);
    } else if (isAndroid) {
      router.replace(targets.android);
    } else {
      router.replace(targets.desktop);
    }
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-dvh p-6">
      <Card className="max-w-sm w-full py-12">
        <CardContent className="flex flex-col gap-2 justify-center items-center">
          <RefreshCwIcon className="size-7 animate-spin text-foreground" />

          <h4 className="text-xl font-bold">Redirecting</h4>

          <div className="flex flex-col items-center mt-4">
            <p className="text-sm text-muted-foreground">
              If you are not redirected automatically,
            </p>
            <Link prefetch={false} href={targets.desktop}>
              <Button size="sm" variant="link" className="cursor-pointer">
                Click here to visit
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
