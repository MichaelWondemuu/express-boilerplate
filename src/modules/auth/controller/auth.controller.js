export class AuthController {
  constructor({ authService }) {
    this.authService = authService;
  }

  listSessions = async (req, res) => {
    const response = await this.authService.listSessions();
    res.json(response);
  };

  getSession = async (req, res) => {
    const response = await this.authService.getSession(req.params.id);
    res.json(response);
  };

  createSession = async (req, res) => {
    const response = await this.authService.createSession(req.body);
    res.status(201).json(response);
  };

  updateSession = async (req, res) => {
    const response = await this.authService.updateSession(req.params.id, req.body);
    res.json(response);
  };

  deleteSession = async (req, res) => {
    const response = await this.authService.deleteSession(req.params.id);
    res.json(response);
  };
}
