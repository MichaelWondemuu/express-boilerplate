import { HttpError } from "@/shared/utils/http-error.js";

export class InventoryService {
  constructor({ inventoryRepository }) {
    this.inventoryRepository = inventoryRepository;
  }

  listInventoryItems = async () => {
    const items = await this.inventoryRepository.findAll({ order: { createdAt: 'DESC' } });
    return { data: items };
  };

  getInventoryItem = async (id) => {
    const item = await this.inventoryRepository.findById(id);
    if (!item) {
      throw new HttpError(404, 'INVENTORY_ITEM_NOT_FOUND', 'Inventory item not found');
    }
    return { data: item };
  };

  createInventoryItem = async ({ name, quantityOnHand } = {}) => {
    if (!name) {
      throw new HttpError(400, 'VALIDATION_ERROR', 'Name is required');
    }

    const normalizedName = String(name).trim();
    const normalizedQuantity = quantityOnHand !== undefined ? parseInt(quantityOnHand, 10) : 0;

    if (isNaN(normalizedQuantity) || normalizedQuantity < 0) {
      throw new HttpError(400, 'VALIDATION_ERROR', 'Quantity on hand must be a valid non-negative integer');
    }

    const item = await this.inventoryRepository.create({
      name: normalizedName,
      quantityOnHand: normalizedQuantity
    });

    return {
      message: "Inventory item created",
      data: item
    };
  };

  updateInventoryItem = async (id, { name, quantityOnHand } = {}) => {
    const item = await this.inventoryRepository.findById(id);
    if (!item) {
      throw new HttpError(404, 'INVENTORY_ITEM_NOT_FOUND', 'Inventory item not found');
    }

    const updateData = {};
    if (name !== undefined) {
      updateData.name = String(name).trim();
    }
    if (quantityOnHand !== undefined) {
      const normalizedQuantity = parseInt(quantityOnHand, 10);
      if (isNaN(normalizedQuantity) || normalizedQuantity < 0) {
        throw new HttpError(400, 'VALIDATION_ERROR', 'Quantity on hand must be a valid non-negative integer');
      }
      updateData.quantityOnHand = normalizedQuantity;
    }

    const updatedItem = await this.inventoryRepository.update(id, updateData);
    return {
      message: "Inventory item updated",
      data: updatedItem
    };
  };

  deleteInventoryItem = async (id) => {
    const item = await this.inventoryRepository.findById(id);
    if (!item) {
      throw new HttpError(404, 'INVENTORY_ITEM_NOT_FOUND', 'Inventory item not found');
    }

    await this.inventoryRepository.delete(id);
    return { message: "Inventory item deleted" };
  };
}
