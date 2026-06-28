"use client";

import { useEffect } from "react";
import { Button, Result } from "antd";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("[App Error]", error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50">
      <Result
        status="error"
        title="Something went wrong"
        subTitle={
          process.env.NODE_ENV === "development"
            ? error.message
            : "An unexpected error occurred. Please try again."
        }
        extra={[
          <Button key="retry" type="primary" onClick={reset}>
            Try again
          </Button>,
          <Button key="home" href="/">
            Go home
          </Button>,
        ]}
      />
    </div>
  );
}
