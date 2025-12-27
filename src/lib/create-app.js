import { OpenAPIHono } from '@hono/zod-openapi';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { fail } from '../utils/response';
import { AppError } from '../utils/errors';
import zodValidationHook from '@/middlewares/hook';
import { htmlAsString } from '@/utils/htmlAsString';

export function createRouter() {
  return new OpenAPIHono({
    defaultHook: zodValidationHook,
    strict: false,
  });
}

export default function createApp() {
  const app = createRouter()
    .use('*', (c, next) =>
      cors({
        origin: c.env.ORIGIN ? c.env.ORIGIN.split(',') : '*',
        allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
        allowHeaders: '*',
      })(c, next)
    )
    .use('/api/v1/*', logger())
    .get('/', (c) => c.html(htmlAsString))
    .get('/ping', (c) => c.text('pong'))
    .notFound((c) => fail(c, 'page not found', 404))
    .onError((err, c) => {
      if (err instanceof AppError) {
        return fail(c, err.message, err.statusCode, err.details);
      }
      console.error('unexpacted Error :' + err.message);
      return fail(c);
    });

  return app;
}
