import { Router } from 'express';
import { validateBody } from "@/shared/middleware/validate.middleware.js";
import { CreatePurchaseOrderDto, UpdatePurchaseOrderDto } from "../dto/create-purchase-order.dto.js";

export const buildPurchasingRouter = ({ controller }) => {
  const router = Router();

  router.get('/', controller.listPurchaseOrders);
  router.get('/:id', controller.getPurchaseOrder);
  router.post('/', validateBody(CreatePurchaseOrderDto), controller.createPurchaseOrder);
  router.put('/:id', validateBody(UpdatePurchaseOrderDto), controller.updatePurchaseOrder);
  router.delete('/:id', controller.deletePurchaseOrder);

  return router;
};
