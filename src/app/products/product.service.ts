import { Injectable } from '@angular/core'

export interface Product {
  id: number
  name: string
  description: string
  category: string
  price: number
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      description: 'Computadora portátil para trabajo y estudio.',
      category: 'Tecnología',
      price: 12500,
    },
    {
      id: 2,
      name: 'Audífonos',
      description: 'Audífonos inalámbricos con sonido estéreo.',
      category: 'Accesorios',
      price: 850,
    },
    {
      id: 3,
      name: 'Mochila',
      description: 'Mochila resistente para uso diario.',
      category: 'Accesorios',
      price: 650,
    },
    {
      id: 4,
      name: 'Tablet',
      description: 'Tablet para entretenimiento y productividad.',
      category: 'Tecnología',
      price: 4800,
    },
    {
      id: 5,
      name: 'Teclado',
      description: 'Teclado inalámbrico para computadora.',
      category: 'Tecnología',
      price: 720,
    },
  ]

  getProducts(): Product[] {
    return this.products
  }

  getProduct(id: number): Product | undefined {
    return this.products.find((product) => product.id === id)
  }

  addRandomProduct(): Product {
    const names = ['Monitor', 'Mouse', 'Cámara', 'Bocina', 'Smartwatch']
    const categories = ['Tecnología', 'Accesorios', 'Hogar']

    const product: Product = {
      id: Date.now(),
      name: names[Math.floor(Math.random() * names.length)],
      description: 'Producto agregado mediante Pull to Refresh.',
      category: categories[Math.floor(Math.random() * categories.length)],
      price: Math.floor(Math.random() * 5000) + 300,
    }

    this.products.push(product)
    return product
  }
}
