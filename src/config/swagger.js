import swaggerJSDoc from "swagger-jsdoc";
import { env } from "./env.js";

export const buildOpenApiSpec = () => {
  return swaggerJSDoc({
    definition: {
      openapi: "3.0.3",
      info: {
        title: "Cheche POS API",
        version: "1.0.0"
      },
      servers: [
        {
          url: `http://localhost:${env.port}`,
          description: "Local"
        }
      ],
      tags: [
        { name: "Users" },
        { name: "Organizations" }
      ],
      components: {
        schemas: {
          User: {
            type: "object",
            properties: {
              id: { type: "string", format: "uuid" },
              email: { type: "string", format: "email" },
              name: { type: "string", nullable: true },
            }
          },
          Organization: {
            type: "object",
            properties: {
              id: { type: "string", format: "uuid" },
              name: { type: "string" },
              address: { type: "string", nullable: true },
              phone: { type: "string", nullable: true },
              email: { type: "string", format: "email", nullable: true },
              website: { type: "string", nullable: true },
              logo: { type: "string", nullable: true },
            }
          },
          ErrorResponse: {
            type: "object",
            properties: {
              error: {
                type: "object",
                properties: {
                  message: { type: "string" },
                  code: { type: "string" }
                }
              }
            }
          }
        }
      }
    },
    apis: ["src/modules/**/routes/*.js"]
  });
};

