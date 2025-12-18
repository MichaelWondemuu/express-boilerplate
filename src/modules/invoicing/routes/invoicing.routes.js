import { Router } from 'express';
import { validateBody } from "@/shared/middleware/validate.middleware.js";
import { CreateInvoiceDto, UpdateInvoiceDto } from "../dto/create-invoice.dto.js";

export const buildInvoicingRouter = ({ controller }) => {
  const router = Router();

  router.get('/', controller.listInvoices);
  router.get('/:id', controller.getInvoice);
  router.post('/', validateBody(CreateInvoiceDto), controller.createInvoice);
  router.put('/:id', validateBody(UpdateInvoiceDto), controller.updateInvoice);
  router.delete('/:id', controller.deleteInvoice);

  return router;
};
