import { HttpError } from "@/shared/utils/http-error.js";

export class InvoicingService {
  constructor({ invoiceRepository }) {
    this.invoiceRepository = invoiceRepository;
  }

  listInvoices = async () => {
    const invoices = await this.invoiceRepository.findAll({ order: { createdAt: 'DESC' } });
    return { data: invoices };
  };

  getInvoice = async (id) => {
    const invoice = await this.invoiceRepository.findById(id);
    if (!invoice) {
      throw new HttpError(404, 'INVOICE_NOT_FOUND', 'Invoice not found');
    }
    return { data: invoice };
  };

  createInvoice = async ({ invoiceNumber, totalAmount } = {}) => {
    if (!invoiceNumber) {
      throw new HttpError(400, 'VALIDATION_ERROR', 'Invoice number is required');
    }

    const normalizedInvoiceNumber = String(invoiceNumber).trim();
    const normalizedTotalAmount = totalAmount ? parseFloat(totalAmount) : 0;

    if (isNaN(normalizedTotalAmount) || normalizedTotalAmount < 0) {
      throw new HttpError(400, 'VALIDATION_ERROR', 'Total amount must be a valid positive number');
    }

    const invoice = await this.invoiceRepository.create({
      invoiceNumber: normalizedInvoiceNumber,
      totalAmount: normalizedTotalAmount
    });

    return {
      message: "Invoice created",
      data: invoice
    };
  };

  updateInvoice = async (id, { invoiceNumber, totalAmount } = {}) => {
    const invoice = await this.invoiceRepository.findById(id);
    if (!invoice) {
      throw new HttpError(404, 'INVOICE_NOT_FOUND', 'Invoice not found');
    }

    const updateData = {};
    if (invoiceNumber !== undefined) {
      updateData.invoiceNumber = String(invoiceNumber).trim();
    }
    if (totalAmount !== undefined) {
      const normalizedTotalAmount = parseFloat(totalAmount);
      if (isNaN(normalizedTotalAmount) || normalizedTotalAmount < 0) {
        throw new HttpError(400, 'VALIDATION_ERROR', 'Total amount must be a valid positive number');
      }
      updateData.totalAmount = normalizedTotalAmount;
    }

    const updatedInvoice = await this.invoiceRepository.update(id, updateData);
    return {
      message: "Invoice updated",
      data: updatedInvoice
    };
  };

  deleteInvoice = async (id) => {
    const invoice = await this.invoiceRepository.findById(id);
    if (!invoice) {
      throw new HttpError(404, 'INVOICE_NOT_FOUND', 'Invoice not found');
    }

    await this.invoiceRepository.delete(id);
    return { message: "Invoice deleted" };
  };
}
