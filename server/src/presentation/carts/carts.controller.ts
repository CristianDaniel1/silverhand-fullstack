import type { Request, Response } from 'express';
import { CartItemResponseDto } from '../../application/carts/dtos/cart-item-response.dto.ts';
import { CartResponseDto } from '../../application/carts/dtos/cart-response.dto.ts';
import { BaseController } from '../shared/controllers/base.controller.ts';
import { IdNumberParamsSchema } from '../shared/schemas/id-number.validator.ts';
import type { CartUseCases } from './interfaces/cart-use-cases.interface.ts';
import { AddToCartSchema } from './schemas/add-to-cart.validator.ts';
import { UpdateCartItemSchema } from './schemas/update-cart-item.validator.ts';

export class CartsController extends BaseController {
  constructor(private readonly useCases: CartUseCases) {
    super();
  }

  getCart = async (req: Request, res: Response) => {
    const user = this.getAuthenticatedUser(req);
    const cart = await this.useCases.getCart.execute(user.id);

    res.status(200).json(CartResponseDto.fromEntity(cart));
  };

  addToCart = async (req: Request, res: Response) => {
    const user = this.getAuthenticatedUser(req);
    const dto = AddToCartSchema.parse(req.body);
    const cartItem = await this.useCases.addToCart.execute(user.id, dto);

    res.status(201).json(CartItemResponseDto.fromEntity(cartItem));
  };

  updateCartItem = async (req: Request, res: Response) => {
    const user = this.getAuthenticatedUser(req);
    const { id } = IdNumberParamsSchema.parse(req.params);
    const dto = UpdateCartItemSchema.parse(req.body);
    const cartItem = await this.useCases.updateCartItem.execute(user.id, id, dto);

    res.status(200).json(CartItemResponseDto.fromEntity(cartItem));
  };

  deleteCartItem = async (req: Request, res: Response) => {
    const user = this.getAuthenticatedUser(req);
    const { id } = IdNumberParamsSchema.parse(req.params);
    await this.useCases.deleteCartItem.execute(user.id, id);

    res.status(204).end();
  };

  clearCart = async (req: Request, res: Response) => {
    const user = this.getAuthenticatedUser(req);
    await this.useCases.clearCart.execute(user.id);

    res.status(204).end();
  };
}
