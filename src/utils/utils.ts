
export const generateId = () => {
   // return Math.random().toString(36).substring(2, 9);
   return crypto.randomUUID();
};

export class Validate {
   static number(value: any) {
      if (typeof value === `number`) {
         return value;
      }
      throw new Error(`Not a number ${value}`);
   }

   static string(value: any) {
      if (typeof value === `string`) {
         return value;
      }
      throw new Error(`Not a string ${value}`);
   }

   static arrayWithStrings(value: any): any[] {
      if (Array.isArray(value) && value.length > 0 && value.every(item => typeof item === 'string')) {
         return value;
      }
      throw new Error(`Not an array of strings ${value}`);
   }

   static arrayWithObjects(value: any): any[] {
      if (Array.isArray(value) && value.length > 0 && value.every(item => typeof item === 'object')) {
         return value;
      }
      throw new Error(`Not an array of objects ${value}`);
   }
}