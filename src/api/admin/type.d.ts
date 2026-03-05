interface Product {
  map: any;
  id: number;
  price: number;
  title: string;
  image: string;
  createAt: string;
  updateAt: string;
}
namespace ADMIN {
  type createProductReq = {
    title: string;
    price: number;
    image: string;
  };

  type createProductRes = {
    message: string;
    products: Product;
  };

  type getProductRes = {
    message: string;
    products: Product[];
  };

  type getProductReq = void;
}
