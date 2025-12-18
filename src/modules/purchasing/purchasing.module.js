import { PurchasingRepository } from './repository/purchasing.repository.js';
import { PurchasingService } from './service/purchasing.service.js';
import { PurchasingController } from './controller/purchasing.controller.js';
import { buildPurchasingRouter } from './routes/purchasing.routes.js';

export const createPurchasingModule = ({ dataSource }) => {
  const purchasingRepository = new PurchasingRepository({ AppDataSource: dataSource });
  const purchasingService = new PurchasingService({ purchasingRepository });
  const purchasingController = new PurchasingController({ purchasingService });

  const router = buildPurchasingRouter({ controller: purchasingController });

  return Object.freeze({
    router
  });
};
