"use client";

// ** Third-Party Imports
import { MotionConfig } from "framer-motion";
import { ThemeProvider as NextThemes } from "next-themes";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NextThemes attribute='class' defaultTheme='system' enableSystem>
      <MotionConfig reducedMotion='user'>{children}</MotionConfig>
    </NextThemes>
  );
}
