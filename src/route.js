// Import all modules
import { createUsersModule } from '@/modules/users/users.module.js';
import { createVehiclesModule } from '@/modules/vehicles/vehicles.module.js';
import { createSalesModule } from '@/modules/sales/sales.module.js';
import { createPurchasingModule } from '@/modules/purchasing/purchasing.module.js';
import { createInvoicingModule } from '@/modules/invoicing/invoicing.module.js';
import { createInvontoryModule } from '@/modules/invontory/invontory.module.js';
import { createAuthModule } from '@/modules/auth/auth.module.js';

/**
 * Register all application routes
 * @param {Express} app - Express application instance
 * @param {DataSource} dataSource - TypeORM DataSource instance
 */
export const registerRoutes = (app, dataSource, baseUrl) => {
  // Initialize all modules and register routes
  const usersModule = createUsersModule({ dataSource });
  app.use(`${baseUrl}/users`, usersModule.router);

  const vehiclesModule = createVehiclesModule({ dataSource });
  app.use(`${baseUrl}/vehicles`, vehiclesModule.router);

  const salesModule = createSalesModule({ dataSource });
  app.use(`${baseUrl}/sales`, salesModule.router);

  const purchasingModule = createPurchasingModule({ dataSource });
  app.use(`${baseUrl}/purchasing`, purchasingModule.router);

  const invoicingModule = createInvoicingModule({ dataSource });
  app.use(`${baseUrl}/invoicing`, invoicingModule.router);

  const inventoryModule = createInvontoryModule({ dataSource });
  app.use(`${baseUrl}/inventory`, inventoryModule.router);

  const authModule = createAuthModule({ dataSource });
  app.use(`${baseUrl}/auth`, authModule.router);
};
