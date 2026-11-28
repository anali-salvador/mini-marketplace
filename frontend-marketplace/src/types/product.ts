export interface Category {
  id: number;
  nombre: string;
}

export interface Product {
  id: number;
  nombre: string;
  // El backend devuelve DECIMAL como texto (por ejemplo "1599.90")
  precio: number | string;
  descripcion?: string;
  ImageUrl?: string | null;
  CategoryId?: number | null;
  category?: Category | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface User {
  id: number;
  nombre: string;
  email: string;
  role: 'ADMIN' | 'CUSTOMER';
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
