import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { CartState, CartItem } from '@/types/cart';

function loadCartFromStorage(): CartState {
    if (typeof window === 'undefined') {
        return { items: [] };
    }

    try {
        const serialized = localStorage.getItem('cart');

        if (!serialized) {
            return { items: [] };
        }

        return JSON.parse(serialized);
    } catch (e) {
        console.error('Ошибка загрузки корзины из localStorage:', e);

        return { items: [] };
    }
}

function saveCartToStorage(state: CartState): void {
    if (typeof window === 'undefined') {
        return
    }
    
    try {
        const serialized = JSON.stringify(state);
        localStorage.setItem('cart', serialized);
    } catch (e) {
        console.error('Ошибка сохранения корзины в localStorage:', e);
    }
}

const initialState: CartState = loadCartFromStorage();

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<Omit<CartItem, 'quantity'>>) => {
            const existingItem = state.items.find((item) => item.id === action.payload.id);
            
            if (!existingItem) {
                state.items.push({ ...action.payload, quantity: 1 });
               
                saveCartToStorage(state);
            }
        },

        removeFromCart: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter((item) => item.id !== action.payload);
            saveCartToStorage(state);
        },

        updateQuantity: (state, action: PayloadAction<{ id: string; quantity: number }>) => {
            const item = state.items.find((item) => item.id === action.payload.id);

            if (item) {
                if (action.payload.quantity <= 0) {
                    state.items = state.items.filter((i) => i.id !== action.payload.id);
                } else if (action.payload.quantity <= item.stock) {
                    item.quantity = action.payload.quantity;
                }

                saveCartToStorage(state);
            }
        },

        clearCart: (state) => {
            state.items = [];
            saveCartToStorage(state);
        },
    },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;