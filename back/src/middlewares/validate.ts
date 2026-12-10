import type { Request, RequestHandler, Response } from 'express';
import type { z } from 'zod';

interface Schemas {
  body?: z.ZodType;
  query?: z.ZodType;
  params?: z.ZodType;
}

// Validates and stores parsed values: body on req.body, query/params on res.locals.
export function validate(schemas: Schemas): RequestHandler {
  return (req, res, next) => {
    try {
      if (schemas.params) res.locals['params'] = schemas.params.parse(req.params);
      if (schemas.query) res.locals['query'] = schemas.query.parse(req.query);
      if (schemas.body) req.body = schemas.body.parse(req.body ?? {});
      next();
    } catch (err) {
      next(err);
    }
  };
}

export const parsedQuery = <T extends z.ZodType>(res: Response, _schema: T): z.infer<T> =>
  res.locals['query'] as z.infer<T>;
export const parsedParams = <T extends z.ZodType>(res: Response, _schema: T): z.infer<T> =>
  res.locals['params'] as z.infer<T>;
export const parsedBody = <T extends z.ZodType>(req: Request, _schema: T): z.infer<T> => req.body as z.infer<T>;
