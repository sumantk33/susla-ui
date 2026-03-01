import LogoLoader from "@/components/loader";
import { EmptyState } from "@/components/ui/empty-state";
import React from "react";

interface WithHocProps {
  loading: boolean;
  error: boolean;
  errorMessage: string;
  children: React.ReactNode;
}

export const WithHoc = ({
  loading,
  error,
  errorMessage,
  children,
}: WithHocProps) => {
  if (loading) {
    return <LogoLoader />;
  }
  if (error) {
    return <EmptyState errorMessage={errorMessage} />;
  }
  return children;
};
