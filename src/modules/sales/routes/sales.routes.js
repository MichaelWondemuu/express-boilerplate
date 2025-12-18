import { Router } from 'express';
import { validateBody } from "@/shared/middleware/validate.middleware.js";
import { CreateSaleDto, UpdateSaleDto } from "../dto/create-sale.dto.js";

export const buildSalesRouter = ({ controller }) => {
  const router = Router();

  /**
   * @openapi
   * /api/sales:
   *   get:
   *     tags:
   *       - Sales
   *     summary: List all sales
   *     responses:
   *       200:
   *         description: OK
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 data:
   *                   type: array
   *                   items:
   *                     $ref: '#/components/schemas/Sale'
   */
  router.get('/', controller.listSales);

  /**
   * @openapi
   * /api/sales/{id}:
   *   get:
   *     tags:
   *       - Sales
   *     summary: Get sale by ID
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: OK
   *       404:
   *         description: Sale not found
   */
  router.get('/:id', controller.getSale);

  /**
   * @openapi
   * /api/sales:
   *   post:
   *     tags:
   *       - Sales
   *     summary: Create a new sale
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required: [saleNumber]
   *             properties:
   *               saleNumber:
   *                 type: string
   *               totalAmount:
   *                 type: number
   *     responses:
   *       201:
   *         description: Created
   *       400:
   *         description: Validation error
   */
  router.post('/', validateBody(CreateSaleDto), controller.createSale);

  /**
   * @openapi
   * /api/sales/{id}:
   *   put:
   *     tags:
   *       - Sales
   *     summary: Update a sale
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               saleNumber:
   *                 type: string
   *               totalAmount:
   *                 type: number
   *     responses:
   *       200:
   *         description: Updated
   *       404:
   *         description: Sale not found
   */
  router.put('/:id', validateBody(UpdateSaleDto), controller.updateSale);

  /**
   * @openapi
   * /api/sales/{id}:
   *   delete:
   *     tags:
   *       - Sales
   *     summary: Delete a sale
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: Deleted
   *       404:
   *         description: Sale not found
   */
  router.delete('/:id', controller.deleteSale);

  return router;
};
