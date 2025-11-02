"use server";

import React from "react";
import { renderToString } from "react-dom/server.browser";
import {
  getKindeRequiredCSS,
  getKindeRequiredJS,
  getKindeNonce,
  getKindeWidget,
  getKindeCSRF,
  getSVGFaviconUrl,
  setKindeDesignerCustomProperties,
} from "@kinde/infrastructure";

const LoginPage = async ({ request, context }: any) => {
  return (
    <html lang={request.locale.lang} dir={request.locale.isRtl ? "rtl" : "ltr"}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="noindex" />
        <meta name="csrf-token" content={getKindeCSRF()} />
        <title>{context.widget.content.page_title}</title>
        <link rel="icon" href={getSVGFaviconUrl()} type="image/svg+xml" />
        {getKindeRequiredCSS()}
        {getKindeRequiredJS()}
        <style nonce={getKindeNonce()}>
          {`:root {
            ${setKindeDesignerCustomProperties({
              baseBackgroundColor: "#f5f5f5",
              baseLinkColor: "#4F46E5",
              buttonBorderRadius: "0.5rem",
              primaryButtonBackgroundColor: "#4F46E5",
              primaryButtonColor: "#fff",
              inputBorderRadius: "0.5rem"
            })}
          }`}
        </style>
        <style nonce={getKindeNonce()}>
          {`
            body {
              margin: 0;
              padding: 0;
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
              background-color: #f5f5f5;
            }
            .container {
              display: flex;
              justify-content: center;
              align-items: center;
              min-height: 100vh;
              padding: 20px;
            }
            .card {
              background: white;
              padding: 40px;
              border-radius: 12px;
              box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
              max-width: 400px;
              width: 100%;
            }
            .header {
              text-align: center;
              margin-bottom: 32px;
            }
            .logo {
              width: 80px;
              height: 80px;
              margin: 0 auto 16px;
              background: #4F46E5;
              border-radius: 40px;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 32px;
              color: white;
              font-weight: 700;
            }
            .title {
              font-size: 28px;
              font-weight: 700;
              color: #1a1a1a;
              margin-bottom: 8px;
            }
            .subtitle {
              font-size: 15px;
              color: #666;
            }
            .note {
              font-size: 13px;
              color: #999;
              text-align: center;
              margin-top: 24px;
            }
          `}
        </style>
      </head>
      <body>
        <div className="container">
          <div className="card">
            <div className="header">
              <div className="logo">K</div>
              <h1 className="title">Bon retour !</h1>
              <p className="subtitle">Connectez-vous avec votre email</p>
            </div>
            <div>{getKindeWidget()}</div>
            <p className="note">
              Vous recevrez un code de vérification par email
            </p>
          </div>
        </div>
      </body>
    </html>
  );
};

export default async function Page(event: any) {
  const page = await LoginPage({ ...event });
  return renderToString(page);
}