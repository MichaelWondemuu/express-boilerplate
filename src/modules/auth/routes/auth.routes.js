import { Router } from 'express';
import { validateBody } from "@/shared/middleware/validate.middleware.js";
import { CreateSessionDto, UpdateSessionDto } from "../dto/create-session.dto.js";

export const buildAuthRouter = ({ controller }) => {
  const router = Router();

  router.get('/sessions', controller.listSessions);
  router.get('/sessions/:id', controller.getSession);
  router.post('/sessions', validateBody(CreateSessionDto), controller.createSession);
  router.put('/sessions/:id', validateBody(UpdateSessionDto), controller.updateSession);
  router.delete('/sessions/:id', controller.deleteSession);

  return router;
};
