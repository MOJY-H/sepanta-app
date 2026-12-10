import path from 'node:path';
import swaggerJsdoc from 'swagger-jsdoc';
import { env } from './env.js';

// Route files carry the @openapi comments (.ts in dev, .js after build).
const routeFiles = path.join(import.meta.dirname, '..', 'modules', '**', '*.routes.{ts,js}');

export const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.3',
    info: { title: 'Sepanta API', version: '1.0.0', description: 'API تور گردشگری سپنتا. موفق: { data } — خطا: { error: { code, message } }' },
    servers: [{ url: `${env.API_PUBLIC_URL}/api` }],
    components: { securitySchemes: { cookieAuth: { type: 'apiKey', in: 'cookie', name: 'access_token' } } },
  },
  apis: [routeFiles],
});
