import { EventsProductDetail, type Config, type Product } from '.';
import { EffectFocusing } from '../effect/EffectFocusing';


interface RenderProductDetailProps {
   config: Config;
   product: Product;
   targetElement: string;
}

interface UserSelection {
   color: string;
   size: string;
   quantity: number;
}

type DOMElements = {
   gallery: HTMLElement | null;
   galleryMain: HTMLImageElement | null;
   galleryThumbnails: HTMLElement | null;
   galleryZoom: HTMLElement | null;
   quantityValue: HTMLElement | null;
   radioInputs: NodeListOf<HTMLInputElement> | null;
};


const formatPrice = (number: number, locale = 'en-US') => {
   return new Intl.NumberFormat(locale).format(number);
}

export class RenderProductDetail {
   config: Config;
   product: Product;
   targetElement: string;
   element: HTMLElement | null;
   $: DOMElements;
   events: EventsProductDetail;
   effect: EffectFocusing;
   userSelection: UserSelection;

   constructor({ config, product, targetElement }: RenderProductDetailProps) {
      this.config = config;
      this.product = product;
      this.targetElement = targetElement;
      this.element = null;

      this.$ = {
         gallery: null,
         galleryMain: null,
         galleryThumbnails: null,
         galleryZoom: null,
         quantityValue: null,
         radioInputs: null,
      };

      this.events = new EventsProductDetail();
      this.effect = new EffectFocusing();

      this.userSelection = {
         color: this.product.colors[0],
         size: this.product.sizes[0],
         quantity: 1,
      };

      this.initRender();
      this.initFunctionality();
   }

   private initRender() {
      this.element = document.querySelector(this.targetElement);

      if (!this.element) {
         throw new Error(`Target ${this.targetElement} not found`);
      }

      this.element.innerHTML = this.render();
   }

   private render() {
      return `
         ${this.renderGallery()}
         <section class="product-container">
            ${this.renderHeader()}
            ${this.renderContent()}
            ${this.renderFooter()}
            <div id="zoom-viewer" class="zoom-viewer"></div>
         </section>
      `
   }

   private renderGallery() {
      const main = this.product.images[0];
      const thumbnails = this.product.images.slice(1);

      return `
         <section class="product-gallery">
            <div class="product-gallery__thumbnails" id="gallery__thumbnails">
               ${thumbnails.map(image => `
                  <button class="product-gallery__thumbnail" data-image="${image.id}" aria-label="Ver imagen ${image.id}">
                     <img src="${image.src}" alt="${image.alt}" />
                  </button>
               `).join('')}
            </div>
            <figure class="product-gallery__main">
                <img id="main-image" src="${main.src}" alt="${main.alt}" />
            </figure>
        </section>
      `
   }

   private renderHeader() {
      const renderStarts = () => {
         return `
            <div class="product-info__stars">
               ${[...Array(5)].map((_, index) => {
            if (this.product.starts.value <= index + 1) {
               return `
               <div class="product-info__star product-info__star-empty">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#888" stroke="#888" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star-icon lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>
               </div>
               `
            }
            return `
               <div class="product-info__star">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#ffc700" stroke="#ffc700" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star-icon lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>
               </div>
            `
         }).join('')}
            </div>
         `
      }

      return `
      <header class="product-info">
         <h2 class="product-info__title">${this.product.name}</h2>

         <p class="product-info__price-group">
            <s class="product-info__price product-info__price--old">
               <data value="${this.product.oldPrice}">${this.config.symbol} ${formatPrice(this.product.oldPrice, this.config.locale)}</data>
            </s>
            <ins class="product-info__price product-info__price--new">
               <data value="${this.product.price}">${this.config.symbol} ${formatPrice(this.product.price, this.config.locale)}</data>
            </ins>
         </p>

         <div class="product-info__rating">
            ${renderStarts()}
            <div class="divider-vertical"></div>
            <span class="product-info__reviews">${this.product.starts.text} </span>
         </div>
      </header>
   `
   }

   private renderContent() {
      const renderSizes = () => {
         const createItem = (value: string) => {
            const container = document.createElement('li');
            const inputRadio = document.createElement('input');
            inputRadio.setAttribute('type', 'radio');
            inputRadio.setAttribute('id', value);
            inputRadio.setAttribute('name', 'size');
            inputRadio.setAttribute('value', value);
            container.appendChild(inputRadio);

            if (value === this.userSelection.size) {
               inputRadio.setAttribute('checked', 'true');
            }

            container.setAttribute('role', 'button');
            container.setAttribute('aria-label', value);
            container.classList.add('product-content__option');
            container.innerHTML += `<label for="${value}">${value}</label>`;
            return container.outerHTML;
         }

         return `
            <div class="product-content__group-size">
               <label for="size" class="product-content__label">Talla</label>
               <ul class="product-content__options">
                  ${this.product.sizes.map(createItem).join('')}
               </ul>
            </div>
      `
      }

      const renderColors = () => {
         const createItem = (value: string) => {
            const container = document.createElement('li');
            const inputRadio = document.createElement('input');
            inputRadio.setAttribute('type', 'radio');
            inputRadio.setAttribute('id', value);
            inputRadio.setAttribute('name', 'color');
            inputRadio.setAttribute('value', value);
            container.appendChild(inputRadio);

            if (value === this.userSelection.color) {
               inputRadio.setAttribute('checked', 'true');
            }

            container.setAttribute('role', 'button');
            container.setAttribute('data-effect', 'focusing');
            container.classList.add('product-content__option');
            container.style.backgroundColor = value;
            return container.outerHTML;
         }

         return `
            <div class="product-content__group-color">
               <label for="color" class="product-content__label">Color</label>
               <ul class="product-content__options">
                  ${this.product.colors.map(createItem).join('')}
               </ul>
            </div>
      `
      }

      return `
         <section class="product-content">
            <p class="product-content__description">
               ${this.product.description}
            </p>
            ${renderSizes()}
            ${renderColors()}
         </section>
      `
   }

   private renderFooter() {
      return `
      <footer class="product-detail__footer">
         <div class="product-detail__quantity" role="group" aria-label="Cantidad del producto">
            <button class="product-detail__quantity-btn" aria-label="decrease"
               type="button">-</button>
            <span class="product-detail__quantity-value" aria-live="polite">1</span>
            <button class="product-detail__quantity-btn" aria-label="increase" type="button">+</button>
         </div>
         <button type="button" class="product-detail__btn">
            ${this.config.buttonText}
         </button>
      </footer>
      `
   }


   //*  ----- 
   private initFunctionality() {
      this.zoomImage();
      this.changeImage();
      this.setupQuantityControls();
      this.setupOptionSelection();
      this.clickAddToCart();
   }

   private zoomImage(): void {
      this.$.galleryMain = this.element?.querySelector<HTMLImageElement>('#main-image') || null;
      const zoomViewer = this.element?.querySelector<HTMLElement>('#zoom-viewer');

      if (!this.$.galleryMain || !zoomViewer) return;

      const cubeCursor: HTMLSpanElement = document.createElement('span');
      cubeCursor.className = 'cubeCursor';

      const parent = this.$.galleryMain.parentElement;
      if (!parent) return;
      parent.appendChild(cubeCursor);

      const CUBE_SIZE = 150;

      cubeCursor.style.width = `${CUBE_SIZE}px`;
      cubeCursor.style.height = `${CUBE_SIZE}px`;

      this.$.galleryMain.addEventListener('mouseenter', () => {
         zoomViewer.style.display = 'block';
         cubeCursor.style.display = 'block';
         zoomViewer.style.backgroundImage = `url(${this.$.galleryMain?.src})`;
      });

      this.$.galleryMain.addEventListener('mousemove', (e: MouseEvent) => {
         const rect = this.$.galleryMain!.getBoundingClientRect();
         const offsetX = e.clientX - rect.left;
         const offsetY = e.clientY - rect.top;

         const percentX = (offsetX / rect.width) * 100;
         const percentY = (offsetY / rect.height) * 100;

         const cubeLeft = offsetX - CUBE_SIZE / 2;
         const cubeTop = offsetY - CUBE_SIZE / 2;

         cubeCursor.style.left = `${cubeLeft}px`;
         cubeCursor.style.top = `${cubeTop}px`;

         zoomViewer.style.backgroundPosition = `${percentX}% ${percentY}%`;
      });

      this.$.galleryMain.addEventListener('mouseleave', () => {
         zoomViewer.style.display = 'none';
         cubeCursor.style.display = 'none';
      });
   }

   private changeImage(): void {
      if (!this.$.galleryMain) {
         this.$.galleryMain = this.element?.querySelector<HTMLImageElement>('#main-image') || null;
      }

      const galleryThumbnails = document.getElementById('gallery__thumbnails');
      if (!galleryThumbnails) return;

      galleryThumbnails.addEventListener('click', (e: MouseEvent) => {
         const target = e.target as HTMLElement;

         if (target && target.tagName === 'IMG') {
            Array.from(galleryThumbnails.children).forEach((child: Element) => {
               child.classList.remove('active-thumbnail');
            });

            const img = target as HTMLImageElement;
            if (this.$.galleryMain) {
               this.$.galleryMain.src = img.src;
            }

            const parent = target.parentElement;
            if (parent) {
               parent.classList.add('active-thumbnail');
            }
         }
      });
   }


   setupQuantityControls() {
      const decreaseBtn = document.querySelector('.product-detail__quantity-btn[aria-label="decrease"]');
      const increaseBtn = document.querySelector('.product-detail__quantity-btn[aria-label="increase"]');
      this.$.quantityValue = document.querySelector('.product-detail__quantity-value');

      if (!decreaseBtn || !increaseBtn || !this.$.quantityValue) return;
      // let quantity = this.userSelection.quantity || 1;

      decreaseBtn.addEventListener('click', () => {
         if (this.userSelection.quantity > 1) {
            this.userSelection.quantity--;
            if (!this.$.quantityValue) return;
            this.$.quantityValue.textContent = `${this.userSelection.quantity}`;
            this.announceSelection({ value: this.userSelection.quantity, name: 'quantity' });
         }
      });

      increaseBtn.addEventListener('click', () => {
         if (this.userSelection.quantity < 99) {
            this.userSelection.quantity++;
            if (!this.$.quantityValue) return;
            this.$.quantityValue.textContent = `${this.userSelection.quantity}`;

            this.announceSelection({ value: this.userSelection.quantity, name: 'quantity' });
         }
      });

      [decreaseBtn, increaseBtn].forEach((btn: any) => {
         btn.addEventListener('keydown', (e: any) => {
            if (e.key === 'Enter' || e.key === ' ') {
               e.preventDefault();
               btn.click();
            }
         });
      });
   }

   setupOptionSelection() {
      this.$.radioInputs = document.querySelectorAll('input[type="radio"]');
      this.$.radioInputs.forEach(input => {
         input.addEventListener('change', () => {
            const value = input.getAttribute('value');
            const name = input.getAttribute('name');
            if (!value || !name) return;
            this.announceSelection({ value, name });
         });
      });
   }

   clickAddToCart() {
      const addToCartBtn = document.querySelector('.product-detail__btn');
      if (!addToCartBtn) return;
      addToCartBtn.addEventListener('click', () => {
         this.events.emit('addToCart', {
            product: this.product,
            userSelection: this.userSelection
         });

         this.resetSelection();
      });
   }

   announceSelection({ value, name }: { value: string | number, name: string }) {
      this.events.emit('change', { value, name });

      switch (name) {
         case 'size':
            this.userSelection.size = String(value);
            break;

         case 'color':
            this.userSelection.color = String(value);
            break;

         case 'quantity':
            this.userSelection.quantity = Number(value);
            break;

         default:
            break;
      }
   }

   private resetSelection(): void {
      if (!this.config.activeReset) return;

      this.userSelection = {
         color: this.product.colors[0],
         size: this.product.sizes[0],
         quantity: 1,
      };

      if (this.$.quantityValue) {
         this.$.quantityValue.textContent = '1';
      }

      if (!this.$.radioInputs) return;
      this.$.radioInputs.forEach((input: HTMLInputElement) => {
         const name = input.getAttribute('name');
         const value = input.getAttribute('value');

         // @ts-ignore - acceder dinámicamente a color o size
         if (this.userSelection[name] === value) {
            input.checked = true;
         } else {
            input.checked = false;
         }
      });
   }

}

