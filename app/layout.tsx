import { Suspense } from "react";
import ClientPWAProvider from "../components/pwaProvider/pwaProvider";
import { Providers } from "../redux/provider";

import "./main.scss"



export default function RootLayout({children}: {children: React.ReactNode}) {
    return (
      <html lang="en">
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