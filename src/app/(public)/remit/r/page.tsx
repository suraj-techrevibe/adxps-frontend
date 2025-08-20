"use client";

import React from "react";
import { useRouter } from "next/navigation";

export default function RemitQrPage() {
  const router = useRouter();

  React.useEffect(() => {
    const targets = {
      ios: "https://apps.apple.com/np/app/ad-remit/id6745160031",
      android:
        "https://play.google.com/store/apps/details?id=com.xpress.ad&pcampaignid=web_share&pli=1",
      desktop: "https://adremit.com.au",
    };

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
    <div className="flex items-center justify-center min-h-dvh">
      <p className="text-lg font-medium text-muted-foreground">
        Redirecting...
      </p>
    </div>
  );
}
