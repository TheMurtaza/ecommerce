import { object, number } from 'joi';

export function addToCartValidation(data) {
  const schema = object({
    productId: number().integer().required(),
    quantity: number().integer().min(1).required(),
  });
  return schema.validate(data);
}

export function updateCartValidation(data) {
  const schema = object({
    cartItemId: number().integer().required(),
    quantity: number().integer().min(1).required(),
  });
  return schema.validate(data);
}

export function removeFromCartValidation(data) {
  const schema = object({
    cartItemId: number().integer().required(),
  });
  return schema.validate(data);
}