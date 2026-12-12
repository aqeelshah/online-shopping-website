import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product, PRODUCTS } from './products';

interface CartItem {
  product: Product;
  quantity: number;
}

@Component({
  imports: [FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Online Shopping Website');
  protected readonly products = PRODUCTS;
  protected readonly categories = ['All', 'Electronics', 'Home', 'Fashion', 'Fitness'];

  protected readonly search = signal('');
  protected readonly category = signal('All');
  protected readonly cart = signal<CartItem[]>([]);
  protected readonly cartOpen = signal(false);
  protected readonly orderPlaced = signal(false);

  protected readonly filteredProducts = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.products.filter((product) => {
      const inCategory = this.category() === 'All' || product.category === this.category();
      const matchesSearch =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term);
      return inCategory && matchesSearch;
    });
  });

  protected readonly cartCount = computed(() =>
    this.cart().reduce((sum, item) => sum + item.quantity, 0),
  );

  protected readonly subtotal = computed(() =>
    this.cart().reduce((sum, item) => sum + item.product.price * item.quantity, 0),
  );

  protected readonly shipping = computed(() =>
    this.subtotal() === 0 || this.subtotal() >= 499 ? 0 : 39,
  );

  protected readonly total = computed(() => this.subtotal() + this.shipping());

  protected addToCart(product: Product): void {
    this.orderPlaced.set(false);
    this.cart.update((items) => {
      const existing = items.find((item) => item.product.id === product.id);
      if (existing) {
        return items.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...items, { product, quantity: 1 }];
    });
    this.cartOpen.set(true);
  }

  protected changeQuantity(productId: number, change: number): void {
    this.cart.update((items) =>
      items
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + change }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  protected removeFromCart(productId: number): void {
    this.cart.update((items) => items.filter((item) => item.product.id !== productId));
  }

  protected checkout(): void {
    if (this.cart().length === 0) return;
    this.cart.set([]);
    this.cartOpen.set(false);
    this.orderPlaced.set(true);
  }

  protected formatPrice(value: number): string {
    return `${value.toLocaleString('da-DK')} kr.`;
  }
}
