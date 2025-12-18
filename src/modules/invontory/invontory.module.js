import { InventoryRepository } from './repository/inventory.repository.js';
import { InventoryService } from './service/inventory.service.js';
import { InventoryController } from './controller/inventory.controller.js';
import { buildInventoryRouter } from './routes/inventory.routes.js';

export const createInvontoryModule = ({ dataSource }) => {
  const inventoryRepository = new InventoryRepository({ AppDataSource: dataSource });
  const inventoryService = new InventoryService({ inventoryRepository });
  const inventoryController = new InventoryController({ inventoryService });

  const router = buildInventoryRouter({ controller: inventoryController });

  return Object.freeze({
    router
  });
};
