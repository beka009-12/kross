import Layout from "@/src/components/layout/Layout";
import { type FC, ReactNode } from "react";

interface IlayoutProps {
  children: ReactNode;
}

const layout: FC<IlayoutProps> = ({ children }) => {
  return <Layout>{children}</Layout>;
};

export default layout;
