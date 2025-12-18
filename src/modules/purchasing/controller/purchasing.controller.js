export class PurchasingController {
  constructor({ purchasingService }) {
    this.purchasingService = purchasingService;
  }

  listPurchaseOrders = async (req, res) => {
    const response = await this.purchasingService.listPurchaseOrders();
    res.json(response);
  };

  getPurchaseOrder = async (req, res) => {
    const response = await this.purchasingService.getPurchaseOrder(req.params.id);
    res.json(response);
  };

  createPurchaseOrder = async (req, res) => {
    const response = await this.purchasingService.createPurchaseOrder(req.body);
    res.status(201).json(response);
  };

  updatePurchaseOrder = async (req, res) => {
    const response = await this.purchasingService.updatePurchaseOrder(req.params.id, req.body);
    res.json(response);
  };

  deletePurchaseOrder = async (req, res) => {
    const response = await this.purchasingService.deletePurchaseOrder(req.params.id);
    res.json(response);
  };
}
