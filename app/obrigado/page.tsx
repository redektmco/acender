import type { Metadata } from "next";
import { Suspense } from "react";
import { Obrigado } from "./obrigado";

export const metadata: Metadata = {
  title: "Simulação recebida | ACENDER",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Obrigado />
    </Suspense>
  );
}
