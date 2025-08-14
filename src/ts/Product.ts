import type { ProductImage, ProductProps, ProductStarts } from '../type/type';
import { generateId, Validate } from '../utils';

export class Product {
   id: string;
   name: string;
   description: string;
   price: number;
   discount?: number;
   oldPrice: number;
   images: ProductImage[];
   sizes: string[];
   colors: string[];
   starts: ProductStarts;

   constructor({
      id,
      name,
      description,
      price,
      discount,
      oldPrice,
      images = [{
         id: generateId(),
         src: '',
         alt: 'Imagen 1'
      }],
      sizes = ['S', 'M', 'L', 'XL'],
      colors = ['#48b'],
      starts = {
         value: 0,
         text: ''
      }
   }: ProductProps) {
      this.id = id ?? generateId();
      this.name = Validate.string(name);
      this.description = Validate.string(description);
      this.price = Validate.number(price);
      this.discount = discount !== undefined ? Validate.number(discount) : undefined;
      this.oldPrice = Validate.number(oldPrice);
      this.images = Validate.arrayWithObjects(images);
      this.sizes = Validate.arrayWithStrings(sizes);
      this.colors = Validate.arrayWithStrings(colors);
      this.starts = {
         value: Validate.number(starts.value),
         text: Validate.string(starts.text)
      };
   }
}
