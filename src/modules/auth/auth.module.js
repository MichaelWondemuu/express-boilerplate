import { AuthSessionRepository } from './repository/auth-session.repository.js';
import { AuthService } from './service/auth.service.js';
import { AuthController } from './controller/auth.controller.js';
import { buildAuthRouter } from './routes/auth.routes.js';

export const createAuthModule = ({ dataSource }) => {
  const authSessionRepository = new AuthSessionRepository({ AppDataSource: dataSource });
  const authService = new AuthService({ authSessionRepository });
  const authController = new AuthController({ authService });

  const router = buildAuthRouter({ controller: authController });

  return Object.freeze({
    router
  });
};
