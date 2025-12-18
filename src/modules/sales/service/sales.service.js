import { HttpError } from "@/shared/utils/http-error.js";

export class SalesService {
  constructor({ salesRepository }) {
    this.salesRepository = salesRepository;
  }

  listSales = async () => {
    const sales = await this.salesRepository.findAll({ order: { createdAt: 'DESC' } });
    return { data: sales };
  };

  getSale = async (id) => {
    const sale = await this.salesRepository.findById(id);
    if (!sale) {
      throw new HttpError(404, 'SALE_NOT_FOUND', 'Sale not found');
    }
    return { data: sale };
  };

  createSale = async ({ saleNumber, totalAmount } = {}) => {
    if (!saleNumber) {
      throw new HttpError(400, 'VALIDATION_ERROR', 'Sale number is required');
    }

    const normalizedSaleNumber = String(saleNumber).trim();
    const normalizedTotalAmount = totalAmount ? parseFloat(totalAmount) : 0;

    if (isNaN(normalizedTotalAmount) || normalizedTotalAmount < 0) {
      throw new HttpError(400, 'VALIDATION_ERROR', 'Total amount must be a valid positive number');
    }

    const sale = await this.salesRepository.create({
      saleNumber: normalizedSaleNumber,
      totalAmount: normalizedTotalAmount
    });

    return {
      message: "Sale created",
      data: sale
    };
  };

  updateSale = async (id, { saleNumber, totalAmount } = {}) => {
    const sale = await this.salesRepository.findById(id);
    if (!sale) {
      throw new HttpError(404, 'SALE_NOT_FOUND', 'Sale not found');
    }

    const updateData = {};
    if (saleNumber !== undefined) {
      updateData.saleNumber = String(saleNumber).trim();
    }
    if (totalAmount !== undefined) {
      const normalizedTotalAmount = parseFloat(totalAmount);
      if (isNaN(normalizedTotalAmount) || normalizedTotalAmount < 0) {
        throw new HttpError(400, 'VALIDATION_ERROR', 'Total amount must be a valid positive number');
      }
      updateData.totalAmount = normalizedTotalAmount;
    }

    const updatedSale = await this.salesRepository.update(id, updateData);
    return {
      message: "Sale updated",
      data: updatedSale
    };
  };

  deleteSale = async (id) => {
    const sale = await this.salesRepository.findById(id);
    if (!sale) {
      throw new HttpError(404, 'SALE_NOT_FOUND', 'Sale not found');
    }

    await this.salesRepository.delete(id);
    return { message: "Sale deleted" };
  };
}
