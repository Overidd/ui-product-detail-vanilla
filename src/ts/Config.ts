import type { ConfigProps } from '../type/type';

export class Config {
   theme: 'light' | 'dark';
   currency: string;
   locale: string;
   buttonText: string;
   symbol: string;
   activeReset?: boolean;

   constructor({
      theme,
      currency,
      locale,
      buttonText,
      activeReset
   }: ConfigProps) {
      this.theme = theme || 'light';
      this.currency = currency || 'PEN';
      this.locale = locale || 'en-US';
      this.buttonText = buttonText || 'Add to cart';
      this.symbol = this.getCurrencySymbol();
      this.activeReset = activeReset;
   }

   private getCurrencySymbol(): string {
      const customSymbols: Record<string, string> = {
         INR: 'Rs.',
         PKR: 'Rs.',
         LKR: 'Rs.',
      };

      if (customSymbols[this.currency]) {
         return customSymbols[this.currency];
      }

      try {
         const formatter = new Intl.NumberFormat(this.locale, {
            style: 'currency',
            currency: this.currency,
            currencyDisplay: 'symbol',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
         });

         const parts = formatter.formatToParts(1);
         const symbol = parts.find(part => part.type === 'currency');
         return symbol ? symbol.value : this.currency;
      } catch (e) {
         console.warn('Error obteniendo símbolo de moneda:', e);
         return this.currency;
      }
   }
}
