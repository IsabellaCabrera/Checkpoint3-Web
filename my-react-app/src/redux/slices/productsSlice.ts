import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface Product {
  id: number | string;
  image: string;
  title: string;
  price: number;
  description: string;
  category: string;
}

interface ProductsState {
  products: Product[];
  cart: Product[];
}

const initialState: ProductsState = {
  products: [],
  cart: [],
};

const productsSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.products = action.payload;
    },
    addProduct: (state, action: PayloadAction<Product>) => {
      state.products = [...state.products, action.payload];
    },
    deleteProduct: (state, action: PayloadAction<number | string>) => {
      state.products = state.products.filter(
        (product) => product.id !== action.payload
      );
    },
  },
});

export const { setProducts, addProduct, deleteProduct } =
  productsSlice.actions;
export default productsSlice.reducer;
