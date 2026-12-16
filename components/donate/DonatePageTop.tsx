"use client";

import { useEffect, useState } from "react";
import DonateHero from "@/components/donate/DonateHero";
import YearEndGivingBanner from "@/components/donate/YearEndGivingBanner";
import { isYearEndGivingBannerVisible } from "@/lib/year-end-giving-banner";

const DonatePageTop = () => {
  const [bannerVisible, setBannerVisible] = useState(false);
  const [evaluated, setEvaluated] = useState(false);

  useEffect(() => {
    setBannerVisible(isYearEndGivingBannerVisible());
    setEvaluated(true);
  }, []);

  return (
    <>
      {bannerVisible ? <YearEndGivingBanner /> : null}
      <DonateHero compactTop={evaluated && bannerVisible} />
    </>
  );
};

export default DonatePageTop;