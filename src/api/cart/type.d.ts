interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  createAt: string;
  updateAt: string;
}

interface Cart {
  id: number;
  userId: number;
  productId: number;
  totalPrice: number;
  product: Product;
  createdAt: string;
  updatedAt: string;
}
namespace CART {
  type addToCartRes = {
    message: string;
    cartItem: Cart;
  };

  type addToCartReq = {
    productId: number;
  };

  type getCartRes = {
    message: string;
    cartItems: Cart[];
  };

  type getCartReq = {
    userId: number;
  };
}
