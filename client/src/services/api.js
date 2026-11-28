// Versión CATÁLOGO: sin base de datos. El menú sale de mockData.js y
// el pedido se manda por WhatsApp. La versión con Supabase está en api.supabase.js.
import { CATEGORIES, PRODUCTS, mockCreateOrder } from './mockData.js';

export const getCategories = async () => ({ data: CATEGORIES });

export const getProducts = async (categoryId) => ({
  data: PRODUCTS
    .filter(p => p.available !== false && (!categoryId || p.category_id === categoryId))
    .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0)),
});

// Arma el pedido y el link de WhatsApp (no guarda nada).
export const createOrder = (orderData) => ({ data: mockCreateOrder(orderData) });
