import "../styles/globals.css";
import Head from "next/head";

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>KINGSBALFX</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#071022" />
      </Head>
      <div className="min-h-screen app-bg text-white">
        <Component {...pageProps} />
      </div>
    </>
  );
}

export default MyApp;
