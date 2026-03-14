import { Product } from './product.model';

// El nodo de nuestra lista enlazada
export class Node {
  public value: Product;
  public next: Node | null;

  constructor(value: Product) {
    this.value = value;
    this.next = null; // Un nuevo nodo no apunta a nada por defecto
  }
}