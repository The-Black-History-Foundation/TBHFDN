"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/common/Navbar";
import GatheringAnnouncementBanner from "@/components/common/GatheringAnnouncementBanner";
import { isGatheringAnnouncementBannerVisible } from "@/lib/gathering-announcement-banner";

const BANNER_OFFSET_VAR = "--gathering-banner-offset";

const SiteHeader = () => {
  const pathname = usePathname();
  const bannerRef = useRef<HTMLDivElement>(null);
  const [bannerVisible, setBannerVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      setBannerVisible(isGatheringAnnouncementBannerVisible(pathname));
    };

    updateVisibility();
    const intervalId = window.setInterval(updateVisibility, 60_000);

    return () => window.clearInterval(intervalId);
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;

    if (!bannerVisible) {
      root.style.setProperty(BANNER_OFFSET_VAR, "0px");
      return;
    }

    const bannerEl = bannerRef.current;
    if (!bannerEl) {
      root.style.setProperty(BANNER_OFFSET_VAR, "0px");
      return;
    }

    const syncOffset = () => {
      root.style.setProperty(BANNER_OFFSET_VAR, `${bannerEl.offsetHeight}px`);
    };

    syncOffset();

    const resizeObserver = new ResizeObserver(syncOffset);
    resizeObserver.observe(bannerEl);
    window.addEventListener("resize", syncOffset);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", syncOffset);
      root.style.setProperty(BANNER_OFFSET_VAR, "0px");
    };
  }, [bannerVisible]);

  return (
    <>
      {bannerVisible ? (
        <GatheringAnnouncementBanner ref={bannerRef} />
      ) : null}
      <Navbar />
    </>
  );
};

export default SiteHeader;