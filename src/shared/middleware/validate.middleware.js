import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { HttpError } from "@/shared/utils/http-error.js";

const flattenErrors = (errors, parentPath = "") => {
  const out = [];

  for (const e of errors ?? []) {
    const path = parentPath ? `${parentPath}.${e.property}` : e.property;

    if (e.constraints) {
      for (const [rule, message] of Object.entries(e.constraints)) {
        out.push({ path, rule, message });
      }
    }

    if (e.children?.length) {
      out.push(...flattenErrors(e.children, path));
    }
  }

  return out;
};

export const validateBody = (DtoClass) => {
  return async (req, res, next) => {
    try {
      const instance = plainToInstance(DtoClass, req.body, {
        enableImplicitConversion: false,
        exposeDefaultValues: true
      });

      const errors = await validate(instance, {
        whitelist: true,
        forbidNonWhitelisted: true,
        forbidUnknownValues: true,
        validationError: { target: false, value: false }
      });

      if (errors.length) {
        return next(
          new HttpError(400, "VALIDATION_ERROR", "Request body validation failed", {
            issues: flattenErrors(errors)
          })
        );
      }

      req.body = instance;
      return next();
    } catch (err) {
      return next(err);
    }
  };
};

