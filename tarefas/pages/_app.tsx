import type { AppProps } from "next/app";
import { Header } from "@/src/components/header";
import { Providers } from "@/src/components/providers";
import "../app/globals.css";

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <Providers>
      <Header />
      <Component {...pageProps} />
    </Providers>
  );
}