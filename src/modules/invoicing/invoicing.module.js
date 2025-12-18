import { InvoiceRepository } from './repository/invoice.repository.js';
import { InvoicingService } from './service/invoicing.service.js';
import { InvoicingController } from './controller/invoicing.controller.js';
import { buildInvoicingRouter } from './routes/invoicing.routes.js';

export const createInvoicingModule = ({ dataSource }) => {
  const invoiceRepository = new InvoiceRepository({ AppDataSource: dataSource });
  const invoicingService = new InvoicingService({ invoiceRepository });
  const invoicingController = new InvoicingController({ invoicingService });

  const router = buildInvoicingRouter({ controller: invoicingController });

  return Object.freeze({
    router
  });
};
