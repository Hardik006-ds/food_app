import {CartProvider} from "./src/context/CartContext";
import AppNavigator from "./Navigation/AppNavigator";


export default function App(){

return(

<CartProvider>

<AppNavigator/>

</CartProvider>

)

}