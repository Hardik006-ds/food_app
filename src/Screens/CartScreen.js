import {
View,
Text,
StyleSheet,
TouchableOpacity,
FlatList
} from "react-native";

import {useContext} from "react";

import {CartContext} from "../context/CartContext";


function CartScreen({navigation}){


const {
cart,
removeFromCart,
increaseCartQuantity

}=useContext(CartContext);



function renderItem({item,index}){


return(


<View style={styles.itemBox}>


<View style={styles.left}>


<Text style={styles.name}>
{item.name}
</Text>



{
item.customizations &&
item.customizations.length > 0 &&


item.customizations.map((custom,index)=>(

<Text 
key={index}
style={styles.custom}
>

+ {custom.name}

</Text>

))


}



</View>





<View style={styles.right}>


<View style={styles.quantityBox}>


<TouchableOpacity

onPress={()=>removeFromCart(index)}

>

<Text style={styles.button}>
-
</Text>


</TouchableOpacity>





<Text style={styles.quantity}>
{item.quantity}
</Text>





<TouchableOpacity

onPress={()=>increaseCartQuantity(index)}

>


<Text style={styles.button}>
+
</Text>


</TouchableOpacity>


</View>





<Text style={styles.price}>

₹{item.finalPrice || item.price}

</Text>


</View>



</View>


)


}




return(


<View style={styles.container}>


<View style={styles.header}>


<TouchableOpacity

onPress={()=>navigation.goBack()}

>

<Text style={styles.back}>
←
</Text>

</TouchableOpacity>



<Text style={styles.title}>
Cart
</Text>


</View>






<FlatList

data={cart}

keyExtractor={(item,index)=>index.toString()}

renderItem={renderItem}


ListEmptyComponent={


<Text style={styles.empty}>
Your cart is empty
</Text>


}


/>





<TouchableOpacity


style={styles.addMore}


onPress={()=>navigation.navigate("Categories")}


>


<Text style={styles.addMoreText}>
+ Add more items
</Text>


</TouchableOpacity>



</View>


)


}





const styles = StyleSheet.create({


container:{

flex:1,

backgroundColor:"#fff",

padding:20

},



header:{

height:60,

flexDirection:"row",

alignItems:"center"

},



back:{

fontSize:30

},



title:{

fontSize:24,

fontWeight:"700",

marginLeft:20

},



itemBox:{

backgroundColor:"#fafafa",

borderRadius:15,

padding:15,

marginBottom:15,

flexDirection:"row",

justifyContent:"space-between",

alignItems:"center"

},



left:{


flex:1


},



name:{


fontSize:17,

fontWeight:"700"


},



custom:{


fontSize:13,

color:"#777",

marginTop:5


},



right:{


alignItems:"flex-end"


},



quantityBox:{


backgroundColor:"#222",

height:40,

width:90,

borderRadius:20,

flexDirection:"row",

justifyContent:"space-around",

alignItems:"center"


},



button:{


color:"#fff",

fontSize:22,

fontWeight:"bold"


},



quantity:{


color:"#fff",

fontSize:16


},



price:{


fontSize:16,

fontWeight:"700",

marginTop:10


},



addMore:{


marginTop:20,

height:55,

borderRadius:15,

borderWidth:1,

borderColor:"#ff9800",

justifyContent:"center",

alignItems:"center"


},



addMoreText:{


color:"#ff9800",

fontSize:18,

fontWeight:"700"


},



empty:{


textAlign:"center",

marginTop:50,

fontSize:18


}


});



export default CartScreen;