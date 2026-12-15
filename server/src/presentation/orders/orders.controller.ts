import type { Request, Response } from 'express';
import { OrderQuoteResponseDto } from '../../application/orders/dtos/order-quote-response.dto.ts';
import { OrderResponseDto } from '../../application/orders/dtos/order-response.dto.ts';
import { PaginationResponseDto } from '../../application/shared/dtos/pagination-response.dto.ts';
import { BaseController } from '../shared/controllers/base.controller.ts';
import { PaginationQuerySchema } from '../shared/schemas/pagination.validator.ts';
import { UuidParamsSchema } from '../shared/schemas/uuid.validator.ts';
import type { OrderUseCases } from './interfaces/order-use-cases.interface.ts';
import { CreateOrderSchema } from './schemas/create-order.validator.ts';
import { GetOrdersQuerySchema } from './schemas/get-orders.validator.ts';
import { PayWithCardSchema } from './schemas/pay-with-card.validator.ts';
import { QuoteOrderQuerySchema } from './schemas/quote-order.validator.ts';
import { UpdateOrderStatusSchema } from './schemas/update-order-status.validator.ts';

export class OrdersController extends BaseController {
  constructor(private readonly useCases: OrderUseCases) {
    super();
  }

  quoteOrder = async (req: Request, res: Response) => {
    const user = this.getAuthenticatedUser(req);
    const query = QuoteOrderQuerySchema.parse(req.query);
    const quote = await this.useCases.quoteOrder.execute(user.id, query);

    res.status(200).json(OrderQuoteResponseDto.fromQuote(quote));
  };

  createOrder = async (req: Request, res: Response) => {
    const user = this.getAuthenticatedUser(req);
    const dto = CreateOrderSchema.parse(req.body);
    const order = await this.useCases.createOrder.execute(user, dto);

    res.status(201).json(OrderResponseDto.fromEntity(order));
  };

  getOrdersOfUser = async (req: Request, res: Response) => {
    const user = this.getAuthenticatedUser(req);
    const pagination = PaginationQuerySchema.parse(req.query);
    const page = await this.useCases.getOrdersOfUser.execute(user.id, pagination);

    res
      .status(200)
      .json(PaginationResponseDto.fromPage(page, pagination, OrderResponseDto.fromEntity));
  };

  getOrders = async (req: Request, res: Response) => {
    const query = GetOrdersQuerySchema.parse(req.query);
    const page = await this.useCases.getOrders.execute(query);

    res.status(200).json(PaginationResponseDto.fromPage(page, query, OrderResponseDto.fromEntity));
  };

  getOrder = async (req: Request, res: Response) => {
    const { id } = UuidParamsSchema.parse(req.params);
    const order = await this.useCases.getOrder.execute(this.getAuthenticatedUser(req), id);

    res.status(200).json(OrderResponseDto.fromEntity(order));
  };

  confirmPixPayment = async (req: Request, res: Response) => {
    const { id } = UuidParamsSchema.parse(req.params);
    const order = await this.useCases.confirmPixPayment.execute(this.getAuthenticatedUser(req), id);

    res.status(200).json(OrderResponseDto.fromEntity(order));
  };

  payOrderWithCard = async (req: Request, res: Response) => {
    const { id } = UuidParamsSchema.parse(req.params);
    const dto = PayWithCardSchema.parse(req.body);
    const order = await this.useCases.payOrderWithCard.execute(
      this.getAuthenticatedUser(req),
      id,
      dto,
    );

    res.status(200).json(OrderResponseDto.fromEntity(order));
  };

  cancelOrder = async (req: Request, res: Response) => {
    const { id } = UuidParamsSchema.parse(req.params);
    const order = await this.useCases.cancelOrder.execute(this.getAuthenticatedUser(req), id);

    res.status(200).json(OrderResponseDto.fromEntity(order));
  };

  updateOrderStatus = async (req: Request, res: Response) => {
    const { id } = UuidParamsSchema.parse(req.params);
    const dto = UpdateOrderStatusSchema.parse(req.body);
    const order = await this.useCases.updateOrderStatus.execute(id, dto);

    res.status(200).json(OrderResponseDto.fromEntity(order));
  };
}
