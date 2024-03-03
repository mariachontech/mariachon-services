// import Analytics from "@/components/gtmComponent";
// import { Suspense } from "react";

type Props = {
  params: {
    region: string;
    city: string;
  };
  children: React.ReactNode;
};

const LadingLayout = ({ params, children }: Props) => {
  return (
    <body>
      {/* <Suspense>
        <Analytics />
      </Suspense> */}

      {children}
    </body>
  );
};

export default LadingLayout;
