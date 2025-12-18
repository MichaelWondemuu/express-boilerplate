import { HttpError } from "@/shared/utils/http-error.js";

export class AuthService {
  constructor({ authSessionRepository }) {
    this.authSessionRepository = authSessionRepository;
  }

  listSessions = async () => {
    const sessions = await this.authSessionRepository.findAll({ order: { createdAt: 'DESC' } });
    return { data: sessions };
  };

  getSession = async (id) => {
    const session = await this.authSessionRepository.findById(id);
    if (!session) {
      throw new HttpError(404, 'SESSION_NOT_FOUND', 'Session not found');
    }
    return { data: session };
  };

  createSession = async ({ userId, expiresAt } = {}) => {
    if (!userId) {
      throw new HttpError(400, 'VALIDATION_ERROR', 'User ID is required');
    }

    if (!expiresAt) {
      throw new HttpError(400, 'VALIDATION_ERROR', 'Expires at is required');
    }

    const expiresAtDate = new Date(expiresAt);
    if (isNaN(expiresAtDate.getTime())) {
      throw new HttpError(400, 'VALIDATION_ERROR', 'Invalid expires at date');
    }

    const session = await this.authSessionRepository.create({
      userId,
      expiresAt: expiresAtDate
    });

    return {
      message: "Session created",
      data: session
    };
  };

  updateSession = async (id, { userId, expiresAt } = {}) => {
    const session = await this.authSessionRepository.findById(id);
    if (!session) {
      throw new HttpError(404, 'SESSION_NOT_FOUND', 'Session not found');
    }

    const updateData = {};
    if (userId !== undefined) {
      updateData.userId = userId;
    }
    if (expiresAt !== undefined) {
      const expiresAtDate = new Date(expiresAt);
      if (isNaN(expiresAtDate.getTime())) {
        throw new HttpError(400, 'VALIDATION_ERROR', 'Invalid expires at date');
      }
      updateData.expiresAt = expiresAtDate;
    }

    const updatedSession = await this.authSessionRepository.update(id, updateData);
    return {
      message: "Session updated",
      data: updatedSession
    };
  };

  deleteSession = async (id) => {
    const session = await this.authSessionRepository.findById(id);
    if (!session) {
      throw new HttpError(404, 'SESSION_NOT_FOUND', 'Session not found');
    }

    await this.authSessionRepository.delete(id);
    return { message: "Session deleted" };
  };
}
