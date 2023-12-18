import React from "react";
import HeroMarketing from "./components/hero-marketing";

import Footer from "@/components/Footer";
import BuildBranding from "./components/build-branding";
import Filosofia from "./components/filosofia";
import WebPages from "./components/web-pages";
import NextStep from "./components/NextStep";

type Props = {};

const MariketingPage = (props: Props) => {
  return (
    <div className="w-screen overflow-hidden">
      <HeroMarketing />
      <BuildBranding />

      <Filosofia />
      <WebPages />

      <NextStep />
      <Footer />
    </div>
  );
};

export default MariketingPage;
