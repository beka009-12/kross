"use client";
import { type FC, ReactNode, Suspense } from "react";
import { Provider } from "../provider/Provider";
import { Toaster } from "react-hot-toast";

interface IlayoutProps {
  children: ReactNode;
}

const LayoutClient: FC<IlayoutProps> = ({ children }) => {
  return (
    <Provider>
      <Suspense fallback={null}>{children}</Suspense>
      <Toaster position="top-center" reverseOrder={false} />
    </Provider>
  );
};

export default LayoutClient;
