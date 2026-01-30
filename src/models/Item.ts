import mongoose, { Schema, model, models } from 'mongoose';

const ItemSchema = new Schema({
  itemName: { type: String, required: true },
  itemCategory: { type: String, required: true },
  itemPrice: { type: Number, required: true },
  status: { type: String, enum: ['available', 'out of stock'], default: 'available' },
}, { timestamps: true });

export const Item = models.Item || model('Item', ItemSchema);