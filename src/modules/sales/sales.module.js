import { SalesRepository } from './repository/sales.repository.js';
import { SalesService } from './service/sales.service.js';
import { SalesController } from './controller/sales.controller.js';
import { buildSalesRouter } from './routes/sales.routes.js';

export const createSalesModule = ({ dataSource }) => {
  const salesRepository = new SalesRepository({ AppDataSource: dataSource });
  const salesService = new SalesService({ salesRepository });
  const salesController = new SalesController({ salesService });

  const router = buildSalesRouter({ controller: salesController });

  return Object.freeze({
    router
  });
};
