export type ProductImage = {
   id: string;
   src: string;
   alt: string;
};

// export type ProductSize = {
//    name: string;
//    value: string;
// };

// export type ProductColor = {
//    value: string;
//    name: string;
// };

export type ProductStarts = {
   value: number;
   text: string;
};

export interface ProductProps {
   id?: string;
   name: string;
   description: string;
   price: number;
   discount?: number;
   oldPrice: number;
   images?: ProductImage[];
   sizes?: string[];
   colors?: string[];
   starts?: ProductStarts;
}


export interface ConfigProps {
   theme?: 'light' | 'dark';
   currency?: string;
   locale?: string;
   buttonText?: string;
   activeReset?: boolean;
}