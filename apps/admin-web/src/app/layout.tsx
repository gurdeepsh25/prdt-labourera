import type { Metadata } from "next";
import type { ReactNode } from "react";
import { APP_NAME } from "@labourera/config";

export const metadata: Metadata = {
  title: { default: `${APP_NAME} Admin`, template: `%s | ${APP_NAME} Admin` },
  description: "LabourEra admin dashboard",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}): JSX.Element {
  return (
    <html lang="en">
      <body>
        {/* Cast through `unknown` to bypass a React 19 type collision
            between the broad `ReactNode` and the strict JSX children type. */}
        {children as unknown as React.ReactNode}
      </body>
    </html>
  );
}
