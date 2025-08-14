// vite.config.ts
import { defineConfig } from 'vite'
import path from 'path'
import dts from 'vite-plugin-dts'               // para generar tipos .d.ts
export default defineConfig({
   build: {
      lib: {
         entry: path.resolve(__dirname, 'src/index.ts'), // punto de entrada de tu librería
         name: 'product-detail',                                // nombre global (iife/umd)
         fileName: (format) => `product-detail-ui.${format}.js`, // salida dist
         formats: ['es', 'umd'],                         // e.g. es + umd
      },
      rollupOptions: {
         external: [],      // aquí pones deps externas que no quieres bundlear
         output: {
            globals: {
               // si pones externals, defines aquí el global name
            }
         }
      }
   },
   plugins: [
      dts({ insertTypesEntry: true })  // genera types en dist/
   ]
})
