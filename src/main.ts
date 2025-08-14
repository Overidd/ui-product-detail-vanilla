import './css/styles.css';
import './css/productDetail.css'
import { RenderProductDetail } from './ts/Render'
import { Product } from './ts/Product'
import { Config } from './ts/Config'

const customConfig = new Config({
  activeReset: false,
  theme: 'dark',
  currency: 'Rs',
  locale: 'es-PE',
  buttonText: 'Añadir al carrito',
});

const product = new Product({
  name: 'Asgaard sofa',
  description: 'Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound.',
  price: 250_000_00,
  oldPrice: 250_900_00,
  images: [
    {
      alt: 'Sofa 1',
      src: './image/sofa1.png',
      id: '1'
    },
    {
      alt: 'Sofa 2',
      src: './image/sofa2.png',
      id: '2'
    },
    {
      alt: 'Sofa 3',
      src: './image/sofa3.png',
      id: '3'
    },
    {
      alt: 'Sofa 4',
      src: './image/sofa4.png',
      id: '4'
    },
    {
      alt: 'Sofa 5',
      src: './image/sofa5.png',
      id: '5'
    }
  ],
  starts: {
    value: 4,
    text: '5 Customer Review',
  },
  colors: ['#816dfa', '#000000', '#b88e2f'],
  sizes: ['L', 'XL', 'XS'],
});


window.addEventListener('load', () => {

  const productDetail = new RenderProductDetail({
    product,
    config: customConfig,
    targetElement: '#app'
  });

  productDetail.events.on('change', (data) => {
    console.log('Cambios del usuario:', data);
  });

  productDetail.events.on('addToCart', (data) => {
    console.log('Agregado al carrito:', data);
  });
});

