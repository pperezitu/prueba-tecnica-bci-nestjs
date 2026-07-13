import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getWelcomePage(): string {
    return `
      <!DOCTYPE html>
      <html lang="es">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Servidor NestJS BFF - Iniciado</title>
          <style>
            * {
              box-sizing: border-box;
              margin: 0;
              padding: 0;
            }

            body {
              align-items: center;
              background: linear-gradient(135deg, #111827, #2563eb);
              color: #111827;
              display: flex;
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              justify-content: center;
              min-height: 100vh;
              padding: 24px;
            }

            main {
              background: #ffffff;
              border-radius: 18px;
              box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
              max-width: 650px;
              padding: 48px;
              text-align: center;
              width: 100%;
            }

            .status {
              align-items: center;
              color: #16a34a;
              display: inline-flex;
              font-weight: 700;
              gap: 10px;
              margin-bottom: 18px;
              font-size: 16px;
            }

            .status::before {
              animation: pulse 1.5s infinite;
              background: #16a34a;
              border-radius: 999px;
              content: "";
              height: 12px;
              width: 12px;
            }

            h1 {
              font-size: 32px;
              margin-bottom: 16px;
              color: #111827;
            }

            .subtitle {
              color: #6b7280;
              font-size: 18px;
              font-weight: 500;
              margin-bottom: 28px;
            }

            p {
              color: #4b5563;
              font-size: 15px;
              line-height: 1.8;
              margin-bottom: 24px;
            }

            .info-box {
              background: #f3f4f6;
              border-left: 4px solid #2563eb;
              border-radius: 8px;
              margin: 24px 0;
              padding: 16px;
              text-align: left;
            }

            .info-box strong {
              color: #111827;
              display: block;
              margin-bottom: 8px;
            }

            .info-box code {
              background: #ffffff;
              border-radius: 4px;
              color: #2563eb;
              display: inline-block;
              font-family: 'Courier New', monospace;
              padding: 6px 12px;
            }

            .endpoints {
              background: #fef3c7;
              border-left: 4px solid #f59e0b;
              border-radius: 8px;
              margin: 24px 0;
              padding: 16px;
              text-align: left;
            }

            .endpoints strong {
              color: #92400e;
              display: block;
              margin-bottom: 12px;
            }

            .endpoint-item {
              background: #ffffff;
              border-radius: 6px;
              color: #1f2937;
              margin: 8px 0;
              padding: 12px;
              font-family: 'Courier New', monospace;
              font-size: 13px;
            }

            .endpoint-item .method {
              color: #059669;
              font-weight: 700;
              margin-right: 8px;
            }

            .endpoint-item .path {
              color: #2563eb;
            }

            .button-group {
              display: flex;
              gap: 12px;
              margin-top: 32px;
              justify-content: center;
              flex-wrap: wrap;
            }

            a {
              background: #2563eb;
              border: none;
              border-radius: 8px;
              color: #ffffff;
              cursor: pointer;
              display: inline-block;
              font-size: 14px;
              font-weight: 600;
              padding: 12px 24px;
              text-decoration: none;
              transition: background 0.3s ease;
            }

            a:hover {
              background: #1d4ed8;
            }

            a.secondary {
              background: #6b7280;
            }

            a.secondary:hover {
              background: #4b5563;
            }

            .footer {
              border-top: 1px solid #e5e7eb;
              color: #6b7280;
              font-size: 12px;
              margin-top: 32px;
              padding-top: 24px;
            }

            .footer a {
              color: #2563eb;
              display: inline;
              padding: 0;
              background: none;
            }

            @keyframes pulse {
              0% {
                opacity: 1;
                transform: scale(1);
              }
              50% {
                opacity: 0.5;
                transform: scale(1.2);
              }
              100% {
                opacity: 1;
                transform: scale(1);
              }
            }

            @media (max-width: 600px) {
              main {
                padding: 32px 24px;
              }

              h1 {
                font-size: 24px;
              }

              .button-group {
                flex-direction: column;
              }

              a {
                width: 100%;
              }
            }
          </style>
        </head>
        <body>
          <main>
            <div class="status">Servidor en línea</div>
            <h1>El servidor está inicializado</h1>
            <p class="subtitle">NestJS Backend for Frontend (BFF)</p>

            <p>
              La aplicación NestJS se levantó correctamente en
              <strong>localhost:3000</strong>.
            </p>

            <div class="info-box">
              <strong>🔐 Información del Servidor</strong>
              <code>Ambiente: development</code><br />
              <code>Framework: NestJS</code><br />
              <code>Node.js: v21.0.0+</code>
            </div>

            <div class="endpoints">
              <strong>🎉 Endpoints Disponibles</strong>
              <div class="endpoint-item">
                <span class="method">GET</span>
                <span class="path">/</span>
                <span style="color: #6b7280;">(esta página)</span>
              </div>
              <div class="endpoint-item">
                <span class="method">GET</span>
                <span class="path">/api/v1/elements</span>
                <span style="color: #6b7280;">(personajes One Piece)</span>
              </div>
            </div>

            <div class="button-group">
              <a href="/api/v1/elements" target="_blank">Ver API de Elementos</a>
              <a href="/api/v1/elements" class="secondary" target="_blank">Documentación</a>
            </div>

            <div class="footer">
              <p>🚀 Migración Express → NestJS completada | v1.0.0</p>
              <p style="margin-top: 8px;">
                Proyecto: <strong>Prueba Técnica BCI</strong>
              </p>
            </div>
          </main>
        </body>
      </html>
    `;
  }
}
