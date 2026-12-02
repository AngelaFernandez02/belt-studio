
import { Component, signal, computed } from '@angular/core';
import { RouterOutlet } from '@angular/router';

type Categoria = 'Todos' | 'Hombre' | 'Mujer';

interface Producto {
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
  categoria: 'Hombre' | 'Mujer';
}

interface ItemCarrito {
  producto: Producto;
  talla: string;
  cantidad: number;
}

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  protected readonly title = signal('belt-studio');

  // Categoría seleccionada
  protected readonly categoriaSeleccionada = signal<Categoria>('Todos');

  // Categorías disponibles
  protected readonly categorias: Categoria[] = [
    'Todos',
    'Hombre',
    'Mujer'
  ];

  
  // Catálogo de productos
  protected readonly productos: Producto[]
  
  = [
    {
      nombre: 'Cinturón Heritage',
      descripcion: 'Cuero color coñac',
      precio: 899,
      imagen: '/images/cinto.jpg',
      categoria: 'Hombre'
    },
    {
      nombre: 'Cinturón Classic',
      descripcion: 'Cuero negro',
      precio: 799,
      imagen: '/images/cintong.jpg',
      categoria: 'Hombre'
    },
    {
      nombre: 'Cinturón Élégance',
      descripcion: 'Cuero color camel',
      precio: 849,
      imagen: '/images/cintomujer.jpg',
      categoria: 'Mujer'
    },
    {
      nombre: 'Cinturón Signature',
      descripcion: 'Cuero chocolate',
      precio: 949,
      imagen: '/images/cinto_cfe_mj.jpg',
      categoria: 'Mujer'
    }

    
  ];

  
  // Productos filtrados automáticamente
  protected readonly productosFiltrados = computed(() => {
    const categoria = this.categoriaSeleccionada();

    if (categoria === 'Todos') {
      return this.productos;
    }

    return this.productos.filter(
      producto => producto.categoria === categoria
    );
  });

  // Cambiar categoría
  protected filtrarPor(categoria: Categoria): void {
    this.categoriaSeleccionada.set(categoria);
  }

  // Producto seleccionado
protected readonly productoSeleccionado = signal<Producto | null>(null);

// Talla seleccionada
protected readonly tallaSeleccionada = signal('M');

// Cantidad
protected readonly cantidad = signal(1);

// Abrir detalle del producto
protected verProducto(producto: Producto): void {
  this.productoSeleccionado.set(producto);
  this.tallaSeleccionada.set('M');
  this.cantidad.set(1);
}

// Cerrar detalle
protected cerrarDetalle(): void {
  this.productoSeleccionado.set(null);
}

// Cambiar talla
protected seleccionarTalla(talla: string): void {
  this.tallaSeleccionada.set(talla);
}

// Aumentar cantidad
protected aumentarCantidad(): void {
  this.cantidad.update(valor => valor + 1);
}

// Disminuir cantidad
protected disminuirCantidad(): void {
  if (this.cantidad() > 1) {
    this.cantidad.update(valor => valor - 1);
  }
}


// Productos agregados al carrito
protected readonly carrito = signal<ItemCarrito[]>([]);

// Mostrar u ocultar carrito
protected readonly mostrarCarrito = signal(false);

// Total de productos
protected readonly totalProductos = computed(() =>
  this.carrito().reduce(
    (total, item) => total + item.cantidad,
    0
  )
);

// Importe total
protected readonly totalCompra = computed(() =>
  this.carrito().reduce(
    (total, item) =>
      total + item.producto.precio * item.cantidad,
    0
  )
);

// Agregar producto
protected agregarAlCarrito(): void {
  const producto = this.productoSeleccionado();

  if (!producto) return;

  const talla = this.tallaSeleccionada();
  const cantidad = this.cantidad();

  const existente = this.carrito().find(
    item =>
      item.producto.nombre === producto.nombre &&
      item.talla === talla
  );

  if (existente) {
    this.carrito.update(items =>
      items.map(item =>
        item.producto.nombre === producto.nombre &&
        item.talla === talla
          ? { ...item, cantidad: item.cantidad + cantidad }
          : item
      )
    );
  } else {
    this.carrito.update(items => [
      ...items,
      { producto, talla, cantidad }
    ]);
  }

  this.cerrarDetalle();
}

// Abrir carrito
protected abrirCarrito(): void {
  this.mostrarCarrito.set(true);
}

// Cerrar carrito
protected cerrarCarrito(): void {
  this.mostrarCarrito.set(false);
}

// Eliminar producto
protected eliminarDelCarrito(index: number): void {
  this.carrito.update(items =>
    items.filter((_, i) => i !== index)
  );
}
}
