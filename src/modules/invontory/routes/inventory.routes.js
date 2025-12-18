import { Router } from 'express';
import { validateBody } from "@/shared/middleware/validate.middleware.js";
import { CreateInventoryItemDto, UpdateInventoryItemDto } from "../dto/create-inventory-item.dto.js";

export const buildInventoryRouter = ({ controller }) => {
  const router = Router();

  router.get('/', controller.listInventoryItems);
  router.get('/:id', controller.getInventoryItem);
  router.post('/', validateBody(CreateInventoryItemDto), controller.createInventoryItem);
  router.put('/:id', validateBody(UpdateInventoryItemDto), controller.updateInventoryItem);
  router.delete('/:id', controller.deleteInventoryItem);

  return router;
};
