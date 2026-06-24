import {createContext, useState} from "react";

export const CartContext = createContext();


export function CartProvider({children}){


const [cart,setCart] = useState([]);



function addToCart(item){


const existingIndex = cart.findIndex(cartItem =>

cartItem.id === item.id &&

JSON.stringify(cartItem.customizations || [])
===
JSON.stringify(item.customizations || [])

);



if(existingIndex !== -1){


const updated = [...cart];

updated[existingIndex].quantity += 1;


setCart(updated);


}

else{


setCart([

...cart,

{
...item,
quantity:1
}

]);


}

}




function removeFromCart(index){


const updated = [...cart];


if(updated[index].quantity > 1){


updated[index].quantity -= 1;


}

else{


updated.splice(index,1);


}


setCart(updated);


}



function increaseCartQuantity(index){


const updated = [...cart];


updated[index].quantity += 1;


setCart(updated);


}




return(

<CartContext.Provider

value={{

cart,
addToCart,
removeFromCart,
increaseCartQuantity

}}

>

{children}

</CartContext.Provider>


)


}