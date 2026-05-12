import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export function CompareGrid({ children }: Props) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</ol>
  );
}
