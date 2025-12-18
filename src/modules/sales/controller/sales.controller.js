export class SalesController {
  constructor({ salesService }) {
    this.salesService = salesService;
  }

  listSales = async (req, res) => {
    const response = await this.salesService.listSales();
    res.json(response);
  };

  getSale = async (req, res) => {
    const response = await this.salesService.getSale(req.params.id);
    res.json(response);
  };

  createSale = async (req, res) => {
    const response = await this.salesService.createSale(req.body);
    res.status(201).json(response);
  };

  updateSale = async (req, res) => {
    const response = await this.salesService.updateSale(req.params.id, req.body);
    res.json(response);
  };

  deleteSale = async (req, res) => {
    const response = await this.salesService.deleteSale(req.params.id);
    res.json(response);
  };
}
