import { Suspense } from "react";
import ClientPWAProvider from "../components/pwaProvider/pwaProvider";
import { Providers } from "../redux/provider";

import { siteUrl } from "../helpers/metadata";
import "./main.scss";

export const metadata = { metadataBase: siteUrl };



export default function RootLayout({children}: {children: React.ReactNode}) {
    return (
      <html lang="ru">
        <body data-theme="dark">  
          <ClientPWAProvider>
            <Providers>  
              <Suspense>
              <div className="main-wrapper">
                {children}
              </div>
              </Suspense>
            </Providers>
          </ClientPWAProvider>
        </body>
      </html>
    )
  }