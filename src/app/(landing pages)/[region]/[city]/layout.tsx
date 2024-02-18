import Analytics from "@/components/gtmComponent";
import { Suspense } from "react";

type Props = {
  params: {
    region: string;
    city: string;
  };
  children: React.ReactNode;
};

const LadingLayout = ({ params, children }: Props) => {
  return (
    <>
      <Suspense>
        <Analytics />
      </Suspense>

      {children}
    </>
  );
};

export default LadingLayout;
