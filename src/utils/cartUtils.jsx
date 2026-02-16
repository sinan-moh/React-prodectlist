export const addToCart = (product) => {
  const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

  const productExists = existingCart.find(
    (item) => item.id === product.id
  );

  let updatedCart;

  if (productExists) {
    updatedCart = existingCart.map((item) =>
      item.id === product.id
        ? { ...item, quantity: (item.quantity || 1) + 1 }
        : item
    );
    
  } else {
    updatedCart = [...existingCart, { ...product, quantity: 1 }];
  }

  localStorage.setItem("cart", JSON.stringify(updatedCart));

  return updatedCart; 
};
