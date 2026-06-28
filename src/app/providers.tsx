"use client";

import { PropsWithChildren, useEffect } from "react";
import { Provider, useDispatch } from "react-redux";
import { App, ConfigProvider, theme } from "antd";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { StyleProvider } from "@ant-design/cssinjs";
import { store } from "@/store";
import { hydrateAuth } from "@/store/modules/auth/authSlice";
import { storage } from "@/lib/utils/storage";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import type { AppDispatch } from "@/store";

function AuthHydrator() {
  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    const token = storage.getAccessToken();
    if (token) dispatch(hydrateAuth({ token }));
  }, [dispatch]);
  return null;
}

function AntdProviders({ children }: PropsWithChildren) {
  return (
    // `layer` puts ALL antd CSS inside @layer antd { } which has lower
    // specificity than Tailwind utilities — fixes all style conflicts.
    <StyleProvider layer>
      <ConfigProvider
        theme={{
          algorithm: theme.defaultAlgorithm,
          token: {
            colorPrimary: "#2563eb",
            borderRadius: 8,
            fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
            fontSize: 14,
          },
        }}
      >
        <AntdRegistry>
          <App>{children}</App>
        </AntdRegistry>
      </ConfigProvider>
    </StyleProvider>
  );
}

export default function Providers({ children }: PropsWithChildren) {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <AuthHydrator />
        <AntdProviders>{children}</AntdProviders>
      </Provider>
    </ErrorBoundary>
  );
}
