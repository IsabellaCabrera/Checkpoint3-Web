
import { useEffect } from "react";


const Store = () => {

useEffect(() => {
    if (products.length > 0) return;
    const getProducts = async () => {
      const res = await fetch("https://fakestoreapi.com/products?limit=20");
      const data = await res.json();
      console.log(data);
    };
    getProducts();
  }, );


  return (
    <>
    <h1>Admin</h1>

    </>
  );
};

export default Store;
/// despues se tiene que hacer un amp para traer los prduectos usando un .map y ya
// aca ando tambien al cart para llenar el cart que esta en eñ slice de los cart