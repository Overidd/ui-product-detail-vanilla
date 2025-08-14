class TrasformColor {

   static lightenRGB(rgb: string, amount = 0.4, opacity = 0.5) {
      const match = rgb.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
      if (!match) return `rgba(255,255,255,${opacity})`; // fallback

      const [, r, g, b] = match.map(Number);

      const mix = (channel: number) => Math.round(channel + (255 - channel) * amount);

      return `rgba(${mix(r)}, ${mix(g)}, ${mix(b)}, ${opacity})`; // con opacidad
   }
}

export class EffectFocusing {
   constructor() {
      this.init();
   }

   init() {
      document.addEventListener('focusin', (e: Event) => {
         const element = (e.target as HTMLElement | any)?.closest('[data-effect="focusing"]');
         if (!element) return;

         const computedStyle = getComputedStyle(element);
         const bgColor = computedStyle.backgroundColor;
         const borderColor = computedStyle.borderColor;
         const colorText = computedStyle.color;


         const isInvalid = (color: string) => {
            const colorSplit = color.split('(')[1].split(')')[0].split(',').splice(0, 3);

            const colorError = {
               black: [0, 0, 0],
               white: [255, 255, 255],
            }
            return Object.values(colorError).some(color => color.every((value, index) => value === Number(colorSplit[index])))
         }

         const baseColor = !isInvalid(bgColor) ? bgColor : (!isInvalid(borderColor) ? borderColor : colorText);
         if (!baseColor) return;

         const focusColor = TrasformColor.lightenRGB(baseColor, 0, 0.3);
         element.style.setProperty('--box-shadow-focus', focusColor);
         element.style.setProperty('--box-shadow-focus-active', focusColor);
      });

      document.addEventListener('focusout', (e) => {
         const element = (e.target as HTMLElement | any)?.closest('[data-effect="focusing"]');
         if (element) {
            element.style.removeProperty('--box-shadow-focus');
         }
      });
   }
}
