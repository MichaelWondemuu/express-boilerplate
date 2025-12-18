export class InventoryController {
  constructor({ inventoryService }) {
    this.inventoryService = inventoryService;
  }

  listInventoryItems = async (req, res) => {
    const response = await this.inventoryService.listInventoryItems();
    res.json(response);
  };

  getInventoryItem = async (req, res) => {
    const response = await this.inventoryService.getInventoryItem(req.params.id);
    res.json(response);
  };

  createInventoryItem = async (req, res) => {
    const response = await this.inventoryService.createInventoryItem(req.body);
    res.status(201).json(response);
  };

  updateInventoryItem = async (req, res) => {
    const response = await this.inventoryService.updateInventoryItem(req.params.id, req.body);
    res.json(response);
  };

  deleteInventoryItem = async (req, res) => {
    const response = await this.inventoryService.deleteInventoryItem(req.params.id);
    res.json(response);
  };
}
