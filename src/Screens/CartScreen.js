import {
View,
Text,
StyleSheet,
TouchableOpacity,
FlatList,
TextInput
} from "react-native";

import {useContext, useState} from "react";

import {CartContext} from "../context/CartContext";


function CartScreen({navigation}){

const [instruction,setInstruction] = useState("");
const [noCutlery,setNoCutlery] = useState(false);
const [noKetchup,setNoKetchup] = useState(false);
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



</View>






<FlatList

data={cart}

keyExtractor={(item,index)=>index.toString()}

renderItem={renderItem}


ListFooterComponent={

<View>


<TouchableOpacity

style={styles.addMore}

onPress={()=>navigation.navigate("Categories")}

>

<Text style={styles.addMoreText}>
+ Add more items
</Text>

</TouchableOpacity>





<Text style={styles.sectionTitle}>
Additional Cooking Instructions (Optional)
</Text>



<Text style={styles.subText}>
Add Cooking/Delivery Instructions (Optional)
</Text>



<View style={styles.inputBox}>


<TextInput

placeholder="e.g. No cutlery, No ketchup, Extra crispy..."

placeholderTextColor="#999"

multiline

maxLength={120}

value={instruction}

onChangeText={setInstruction}

style={styles.input}


/>


<Text style={styles.counter}>
{instruction.length}/120
</Text>


</View>




<View style={styles.options}>


<TouchableOpacity

style={[
styles.optionButton,
noCutlery && styles.selectedOption
]}

onPress={()=>setNoCutlery(!noCutlery)}

>

<Text style={styles.optionText}>
✓ No Cutlery
</Text>


</TouchableOpacity>





<TouchableOpacity

style={[
styles.optionButton,
noKetchup && styles.selectedOption
]}

onPress={()=>setNoKetchup(!noKetchup)}

>

<Text style={styles.optionText}>
✓ No Ketchup
</Text>


</TouchableOpacity>


</View>







<View style={styles.paymentBox}>


<Text style={styles.sectionTitle}>
Payment Summary
</Text>



<View style={styles.row}>

<Text>
Sub Total
</Text>


<Text>
₹{cart.reduce(
(sum,item)=>sum+(item.finalPrice || item.price)*item.quantity,
0
)}
</Text>


</View>



<View style={styles.row}>

<Text>
Delivery
</Text>


<Text>
₹13
</Text>


</View>



<View style={styles.line}/>




<View style={styles.row}>


<Text style={styles.total}>
Total
</Text>



<Text style={styles.total}>
₹{
cart.reduce(
(sum,item)=>sum+(item.finalPrice || item.price)*item.quantity,
0
)+13
}
</Text>



</View>




<Text style={styles.vat}>
Inclusive of VAT 15%
</Text>


</View>





<TouchableOpacity

style={styles.placeOrder}

>

<Text style={styles.placeText}>
1     Place Order
</Text>


<Text style={styles.placeText}>
₹{
cart.reduce(
(sum,item)=>sum+(item.finalPrice || item.price)*item.quantity,
0
)+13
}
</Text>


</TouchableOpacity>



</View>

}

/>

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
marginHorizontal:20,
height:50,
borderWidth:1,
borderColor:"#ff9800",
borderRadius:15,
justifyContent:"center",
alignItems:"center",
marginBottom:30
},


addMoreText:{
color:"#ff9800",
fontSize:16,
fontWeight:"700"
},

sectionTitle:{

fontSize:18,
fontWeight:"700",
marginTop:15,
marginBottom:8

},


subText:{

color:"#777",
marginBottom:10

},


inputBox:{

height:120,
backgroundColor:"#f5f5f5",
borderRadius:20,
padding:15,
marginBottom:15

},


input:{

fontSize:15,
flex:1

},


counter:{

position:"absolute",
right:15,
bottom:10,
color:"#777"

},


options:{

flexDirection:"row",
gap:10,
marginBottom:25

},


optionButton:{

borderWidth:1,
borderColor:"#ff3333",
paddingHorizontal:20,
paddingVertical:10,
borderRadius:25

},


selectedOption:{

backgroundColor:"#ffeaea"

},


optionText:{

color:"#d22",
fontWeight:"600"

},



paymentBox:{

backgroundColor:"#fafafa",
borderRadius:15,
padding:20,
marginBottom:20

},



row:{

flexDirection:"row",
justifyContent:"space-between",
marginVertical:8

},



line:{

height:1,
backgroundColor:"#ddd",
marginVertical:10

},



total:{

fontWeight:"700",
fontSize:17

},


vat:{

color:"#ff9800",
marginTop:5

},



placeOrder:{

height:60,
backgroundColor:"#f20b2d",
borderRadius:15,
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
paddingHorizontal:25,
marginBottom:20

},


placeText:{

color:"#fff",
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