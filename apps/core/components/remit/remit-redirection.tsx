"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRightIcon, RefreshCwIcon } from "lucide-react";

import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/empty";
import { Button } from "@workspace/ui/components/button";

// Previous targets (kept for temporary switch-over):
// const targets = {
//   ios: "https://apps.apple.com/np/app/ad-remit/id6745160031",
//   android:
//     "https://play.google.com/store/apps/details?id=com.xpress.ad&pcampaignid=web_share&pli=1",
//   desktop: "https://adremit.com.au",
// };

const targets = {
  mobile:
    "https://lemfi.onelink.me/S0R1/get-app?af_sub1=header_nav&af_sub2=home_page",
  desktop: "https://adremit.com.au",
};

export function RemitRedirection() {
  const [target, setTarget] = React.useState(targets.desktop);

  React.useEffect(() => {
    const userAgent = navigator.userAgent;
    const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(userAgent);
    const nextTarget = isMobile ? targets.mobile : targets.desktop;

    // const isIOS = /iPad|iPhone|iPod/.test(userAgent);
    // const isAndroid = /Android/i.test(userAgent);

    // if (isIOS) {
    //   router.replace(targets.ios);
    // } else if (isAndroid) {
    //   router.replace(targets.android);
    // } else {
    //   router.replace(targets.desktop);
    // }

    setTarget(nextTarget);
    window.location.replace(nextTarget);
  }, []);

  return (
    <div className="flex items-center justify-center min-h-dvh p-6">
      <Empty className="border border-solid max-w-md">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <RefreshCwIcon />
          </EmptyMedia>
          <EmptyTitle>Redirecting</EmptyTitle>
          <EmptyDescription>
            If you are not redirected automatically, kindly click the link below
            to visit.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button
            size="sm"
            variant="link"
            className="text-muted-foreground"
            asChild
          >
            <Link prefetch={false} href={target} replace={true}>
              Visit <ArrowUpRightIcon />
            </Link>
          </Button>
        </EmptyContent>
      </Empty>
    </div>
  );
}
