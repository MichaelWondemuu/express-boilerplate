import { HttpError } from "@/shared/utils/http-error.js";

export class PurchasingService {
  constructor({ purchasingRepository }) {
    this.purchasingRepository = purchasingRepository;
  }

  listPurchaseOrders = async () => {
    const purchaseOrders = await this.purchasingRepository.findAll({ order: { createdAt: 'DESC' } });
    return { data: purchaseOrders };
  };

  getPurchaseOrder = async (id) => {
    const purchaseOrder = await this.purchasingRepository.findById(id);
    if (!purchaseOrder) {
      throw new HttpError(404, 'PURCHASE_ORDER_NOT_FOUND', 'Purchase order not found');
    }
    return { data: purchaseOrder };
  };

  createPurchaseOrder = async ({ poNumber, status } = {}) => {
    if (!poNumber) {
      throw new HttpError(400, 'VALIDATION_ERROR', 'PO number is required');
    }

    const normalizedPoNumber = String(poNumber).trim();
    const normalizedStatus = status ? String(status).trim().toUpperCase() : 'DRAFT';

    const purchaseOrder = await this.purchasingRepository.create({
      poNumber: normalizedPoNumber,
      status: normalizedStatus
    });

    return {
      message: "Purchase order created",
      data: purchaseOrder
    };
  };

  updatePurchaseOrder = async (id, { poNumber, status } = {}) => {
    const purchaseOrder = await this.purchasingRepository.findById(id);
    if (!purchaseOrder) {
      throw new HttpError(404, 'PURCHASE_ORDER_NOT_FOUND', 'Purchase order not found');
    }

    const updateData = {};
    if (poNumber !== undefined) {
      updateData.poNumber = String(poNumber).trim();
    }
    if (status !== undefined) {
      updateData.status = String(status).trim().toUpperCase();
    }

    const updatedPurchaseOrder = await this.purchasingRepository.update(id, updateData);
    return {
      message: "Purchase order updated",
      data: updatedPurchaseOrder
    };
  };

  deletePurchaseOrder = async (id) => {
    const purchaseOrder = await this.purchasingRepository.findById(id);
    if (!purchaseOrder) {
      throw new HttpError(404, 'PURCHASE_ORDER_NOT_FOUND', 'Purchase order not found');
    }

    await this.purchasingRepository.delete(id);
    return { message: "Purchase order deleted" };
  };
}
