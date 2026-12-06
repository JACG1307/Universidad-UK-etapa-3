import { Component, OnInit, NO_ERRORS_SCHEMA } from '@angular/core'
import {
  NativeScriptCommonModule,
  NativeScriptFormsModule,
  RouterExtensions,
} from '@nativescript/angular'
import { Dialogs } from '@nativescript/core'
import { Product, ProductService } from './product.service'

@Component({
  selector: 'Products',
  standalone: true,
  imports: [NativeScriptCommonModule, NativeScriptFormsModule],
  schemas: [NO_ERRORS_SCHEMA],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
})
export class ProductsComponent implements OnInit {
  products: Product[] = []
  filteredProducts: Product[] = []
  searchText = ''
  isAnimating = false

  constructor(
    private productService: ProductService,
    private routerExtensions: RouterExtensions,
  ) {}

  ngOnInit(): void {
    this.products = this.productService.getProducts()
    this.filteredProducts = [...this.products]
  }

  searchProducts(): void {
    const text = this.searchText.toLowerCase().trim()

    if (!text) {
      this.filteredProducts = [...this.products]
      return
    }

    this.filteredProducts = this.products.filter((product) =>
      product.name.toLowerCase().includes(text),
    )
  }

  onProductTap(product: Product): void {
    this.routerExtensions.navigate(['/products/detail', product.id])
  }

  refreshList(args: any): void {
    const pullRefresh = args.object

    setTimeout(() => {
      const newProduct = this.productService.addRandomProduct()

      this.products = this.productService.getProducts()
      this.filteredProducts = [...this.products]

      pullRefresh.refreshing = false

      Dialogs.alert({
        title: 'Actualizado',
        message: `Nuevo producto: ${newProduct.name}`,
        okButtonText: 'Aceptar',
      })
    }, 800)
  }

  chooseCategory(product: Product): void {
    Dialogs.action({
      title: 'Categoría',
      message: `Selecciona una categoría para ${product.name}`,
      cancelButtonText: 'Cancelar',
      actions: ['Tecnología', 'Accesorios', 'Hogar'],
    }).then((result) => {
      if (result && result !== 'Cancelar') {
        product.category = result

        Dialogs.alert({
          title: 'Categoría actualizada',
          message: `Categoría actualizada: ${result}`,
          okButtonText: 'Aceptar',
        })
      }
    })
  }

  onLongPress(product: Product): void {
    Dialogs.alert({
      title: 'Selección',
      message: `Producto seleccionado: ${product.name}`,
      okButtonText: 'Aceptar',
    })
  }

  animateButton(args: any): void {
    const button = args.object
    this.isAnimating = true

    button
      .animate({
        rotate: 360,
        duration: 500,
      })
      .then(() => {
        this.isAnimating = false
      })
  }
}