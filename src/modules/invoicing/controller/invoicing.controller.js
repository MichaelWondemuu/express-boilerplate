export class InvoicingController {
  constructor({ invoicingService }) {
    this.invoicingService = invoicingService;
  }

  listInvoices = async (req, res) => {
    const response = await this.invoicingService.listInvoices();
    res.json(response);
  };

  getInvoice = async (req, res) => {
    const response = await this.invoicingService.getInvoice(req.params.id);
    res.json(response);
  };

  createInvoice = async (req, res) => {
    const response = await this.invoicingService.createInvoice(req.body);
    res.status(201).json(response);
  };

  updateInvoice = async (req, res) => {
    const response = await this.invoicingService.updateInvoice(req.params.id, req.body);
    res.json(response);
  };

  deleteInvoice = async (req, res) => {
    const response = await this.invoicingService.deleteInvoice(req.params.id);
    res.json(response);
  };
}
