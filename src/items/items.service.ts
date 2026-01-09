import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Item } from './item.schema';

@Injectable()
export class ItemsService {
  constructor(
    @InjectModel(Item.name)
    private itemModel: Model<Item>,
  ) {}

  findAll() {
    return this.itemModel.find().exec();
  }

  create(data: Partial<Item>) {
    return this.itemModel.create(data);
  }

  remove(id: string) {
    return this.itemModel.findByIdAndDelete(id).exec();
  }
}
