import { Injectable } from '@nestjs/common';
import { Product } from '../model/product.model';
import { Node } from '../model/node.model';

@Injectable()
export class ProductRepository {
  // 'head' es el punto de entrada a nuestra lista. Si es null, la lista está vacía.
  private head: Node | null = null;

  /**
   * Agrega un nuevo producto al final de la lista enlazada.
   * Complejidad: O(n) porque debe recorrer la lista para encontrar el final.
   */
  add(product: Product): Product {
    const newNode = new Node(product);

    // Caso 1: La lista está vacía. El nuevo nodo es la cabeza.
    if (!this.head) {
      this.head = newNode;
      return product;
    }

    // Caso 2: La lista no está vacía. Recorremos hasta el último nodo.
    let currentNode = this.head;
    while (currentNode.next !== null) {
      currentNode = currentNode.next;
    }

    // Enlazamos el último nodo con el nuevo nodo.
    currentNode.next = newNode;
    return product;
  }

  // Busca un producto por su ID.
  // Complejidad: O(n) en el peor caso, ya que podría tener que recorrer toda la lista.

  findById(id: string): Product | null {
    let currentNode = this.head;

    // Recorremos la lista mientras haya nodos.
    while (currentNode !== null) {
      if (currentNode.value.id === id) {
        return currentNode.value; // ¡Encontrado!
      }
      currentNode = currentNode.next;
    }

    return null; // No se encontró el producto.
  }

  // Devuelve todos los productos de la lista.
  //Complejidad: O(n) porque debe recorrer toda la lista.

  findAll(): Product[] {
    const products: Product[] = [];
    let currentNode = this.head;

    while (currentNode !== null) {
      products.push(currentNode.value);
      currentNode = currentNode.next;
    }

    return products;
  }

  // Elimina un producto por su ID.
  //Complejidad: O(n) en el peor caso.

  deleteById(id: string): Product | null {
    if (!this.head) {
      return null; // La lista está vacía, no hay nada que borrar.
    }

    // Caso 1: El nodo a eliminar es la cabeza de la lista.
    if (this.head.value.id === id) {
      const deletedProduct = this.head.value;
      this.head = this.head.next; // La nueva cabeza es el siguiente nodo.
      return deletedProduct;
    }

    // Caso 2: El nodo a eliminar está en medio o al final.
    let currentNode = this.head;
    // Buscamos el nodo ANTERIOR al que queremos borrar.
    while (currentNode.next !== null && currentNode.next.value.id !== id) {
      currentNode = currentNode.next;
    }

    // Si encontramos el nodo anterior (currentNode.next no es null)
    if (currentNode.next !== null) {
      const deletedProduct = currentNode.next.value;
      // "Saltamos" el nodo a eliminar, enlazando el anterior con el siguiente.
      currentNode.next = currentNode.next.next;
      return deletedProduct;
    }

    return null; // No se encontró el producto para eliminar.
  }
}
