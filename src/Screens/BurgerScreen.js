import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Modal,
} from "react-native";

import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

function BurgerScreen({navigation}) {
const {
cart,
addToCart,
removeFromCart
}=useContext(CartContext);
const [searchText,setSearchText] = useState("");
const [selectedBurger,setSelectedBurger] = useState(null);
const [modalVisible,setModalVisible] = useState(false);

const categories = [

{
id:"1",
name:"🍔 Burger"
},

{
id:"2",
name:"🍕 Pizza"
},

{
id:"3",
name:"🍝 Pasta"
},

{
id:"4",
name:"🥗 Salad"
},

{
id:"5",
name:"🍣 Sushi"
},

];


const burgers=[

{
id:"burger_1",

name:"Chicken Cheese Burger",

hotel:"Hotel Sohona",

price:125,

ingredients:[
"Chicken Patty",
"Cheese",
"Lettuce",
"Tomato",
"Onion",
"Special Sauce"
],

color:"#c8f2b5",

image:require("../../assets/ChickenCheeseBurger.png")

},


{
id:"burger_2",
name:"Mutton Cheese Burger",
hotel:"Bistro Chats",
price:150,
color:"#f3efb4",
image:require("../../assets/mcburger.png")
},


{
id:"burger_3",
name:"Veg Burger",
hotel:"Hotel Oasis",
price:75,
color:"#b8edcc",
image:require("../../assets/burger.png")
},


{
id:"burger_4",
name:"Double Chicken Burger",
hotel:"Burger Point",
price:175,
color:"#b9e7ed",
image:require("../../assets/burger.png")
},


{
id:"burger_5",
name:"Classic Burger",
hotel:"Food Hub",
price:100,
color:"#b7c8f3",
image:require("../../assets/burger.png")
}


];



const filteredBurgers = burgers.filter((item)=>

item.name
.toLowerCase()
.includes(searchText.toLowerCase())

);

function increaseQuantity(item){


navigation.navigate(
"BurgerCustomization",
{
burger:item
}
)


}

function getBurgerQuantity(id){

let total = 0;

cart.forEach(item=>{

if(item.id === id){
total += item.quantity;
}

});

return total;

}

function decreaseQuantity(id){

for(let i = cart.length - 1; i >= 0; i--){

if(cart[i].id === id){

removeFromCart(i);

break;

}

}

}


return(

<View style={styles.container}>


{/* HEADER */}

<View style={styles.header}>


<View>

<Text style={styles.heading}>
Are You Hungry?
</Text>


<TextInput

placeholder="Search for your food..."

placeholderTextColor="#ddd"

style={styles.search}

value={searchText}

onChangeText={setSearchText}

/>

</View>



<TouchableOpacity

style={styles.cart}

onPress={()=>navigation.navigate("Cart")}

>

<Text>
🛒 {cart.length}
</Text>


</TouchableOpacity>



</View>





{/* CATEGORY TABS */}


<ScrollView
horizontal
showsHorizontalScrollIndicator={false}
style={styles.tabsScroll}
contentContainerStyle={styles.tabsContainer}
>


{
categories.map((item,index)=>(


<TouchableOpacity

key={item.id}

style={[
styles.tab,

index===0 && styles.activeTab

]}

>


<Text

style={[
styles.tabText,

index===0 && styles.activeText

]}

>

{item.name}

</Text>


</TouchableOpacity>



))

}



</ScrollView>






<Text style={styles.title}>
Top Categories
</Text>





<FlatList


data={filteredBurgers}


numColumns={2}


showsVerticalScrollIndicator={false}



contentContainerStyle={{
paddingBottom:50
}}



renderItem={({item})=>(


<View style={styles.cardWrapper}>


<TouchableOpacity

style={[
styles.card,
{
backgroundColor:item.color
}
]}

onPress={()=>{

setSelectedBurger(item);

setModalVisible(true);

}}

>


<Image

source={item.image}

style={styles.foodImage}

/>



<View style={styles.details}>


<Text style={styles.foodName}>
{item.name}
</Text>


<Text style={styles.hotel}>
{item.hotel}
</Text>


<Text style={styles.price}>
Rs. {item.price}
</Text>


</View>



{
getBurgerQuantity(item.id) ?

<View style={styles.quantityBox}>


<TouchableOpacity
onPress={()=>decreaseQuantity(item.id)}
>

<Text style={styles.qtyButton}>
-
</Text>

</TouchableOpacity>



<Text style={styles.quantity}>
{
getBurgerQuantity(item.id)
}
</Text>


<TouchableOpacity
onPress={()=>increaseQuantity(item)}
>

<Text style={styles.qtyButton}>
+
</Text>

</TouchableOpacity>


</View>


:

<TouchableOpacity

style={styles.addButton}

onPress={()=>increaseQuantity(item)}

>

<Text style={styles.addText}>
Add
</Text>


</TouchableOpacity>

}



</TouchableOpacity>


</View>


)}



/>

<Modal

visible={modalVisible}

transparent

animationType="fade"

>


<View style={styles.overlay}>


<View style={styles.modalBox}>


<TouchableOpacity

style={styles.close}

onPress={()=>setModalVisible(false)}

>

<Text>
✕
</Text>


</TouchableOpacity>



<Image

source={selectedBurger?.image}

style={styles.modalImage}

/>



<View style={styles.modalContent}>


<Text style={styles.veg}>
🟢 Veg
</Text>



<Text style={styles.modalName}>
{selectedBurger?.name}
</Text>



<Text style={styles.modalPrice}>
₹{selectedBurger?.price}
</Text>



<Text style={styles.description}>

A delicious burger prepared with fresh ingredients,
crispy patty and special sauce.

</Text>



<TouchableOpacity

style={styles.modalAdd}

onPress={()=>{

setModalVisible(false);

navigation.navigate(
"BurgerCustomization",
{
burger:selectedBurger
}

)

}}

>


<Text style={styles.modalAddText}>
ADD
</Text>


</TouchableOpacity>


</View>


</View>


</View>


</Modal>

</View>


)

}



const styles=StyleSheet.create({



container:{

flex:1,

backgroundColor:"#fff"

},



header:{


backgroundColor:"#252938",

height:210,

borderBottomLeftRadius:30,

borderBottomRightRadius:30,


padding:25,


flexDirection:"row",

justifyContent:"space-between"


},



heading:{

color:"#fff",

fontSize:22,

fontWeight:"700",

marginTop:20


},



search:{


marginTop:25,

height:55,

width:300,

backgroundColor:"#505463",

borderRadius:30,

paddingHorizontal:20,

color:"#fff"


},



cart:{


marginTop:30,

backgroundColor:"#4b4d58",

height:45,

width:55,

borderRadius:25,

justifyContent:"center",

alignItems:"center"


},



tabsScroll:{
    marginTop:10,
    height:50,
},


tabsContainer:{

    paddingHorizontal:15,

    alignItems:"center",

},



tab:{


    height:38,

    minWidth:85,

    paddingHorizontal:15,

    borderRadius:10,

    backgroundColor:"#eeeeee",

    justifyContent:"center",

    alignItems:"center",

    marginRight:10,

},



activeTab:{


    backgroundColor:"#20c55a",

},



tabText:{


    fontSize:14,

    fontWeight:"600",

    color:"#333",

},


activeText:{

    color:"#000"

},



title:{


fontSize:22,

fontWeight:"700",

marginLeft:15,

marginBottom:10


},




cardWrapper:{


width:"45%",


height:240,


marginLeft:15,


marginBottom:20,


},



card:{


height:220,


borderRadius:20,


padding:15,


overflow:"hidden",


},



foodImage:{


height:105,

width:120,


alignSelf:"center",


},



details:{


position:"absolute",


left:15,


bottom:25,


},



foodName:{


fontSize:15,


fontWeight:"700",


},



hotel:{


fontSize:13,


marginTop:4,


},



price:{


fontSize:15,


fontWeight:"700",


marginTop:3,


},




addButton:{


position:"absolute",


right:0,


bottom:0,


height:45,


width:55,


backgroundColor:"#222",


borderTopLeftRadius:15,


justifyContent:"center",


alignItems:"center",


},



addText:{


color:"#fff",


fontSize:14,


fontWeight:"600"

},

overlay:{


flex:1,

backgroundColor:"rgba(0,0,0,0.5)",

justifyContent:"center",

alignItems:"center"


},



modalBox:{


width:"85%",


backgroundColor:"#fafafa",

borderRadius:25,

overflow:"hidden"


},



modalImage:{


width:"100%",

height:260,


},



close:{


position:"absolute",

right:20,

top:20,

backgroundColor:"#fff",

height:35,

width:35,

borderRadius:20,

zIndex:5,

alignItems:"center",

justifyContent:"center"


},



modalContent:{


padding:20


},



veg:{


color:"#18a85a",

fontWeight:"700"

},



modalName:{


fontSize:22,

fontWeight:"700",

marginTop:10

},



modalPrice:{


fontSize:18,

fontWeight:"700",

marginTop:5

},



description:{


marginTop:15,

fontSize:15,

color:"#555"


},



modalAdd:{


marginTop:20,

height:50,

borderWidth:1,

borderRadius:10,

justifyContent:"center",

alignItems:"center"


},



modalAddText:{


fontSize:18,

fontWeight:"700",

color:"#18a86a"


},



quantityBox:{


position:"absolute",

right:0,

bottom:0,

backgroundColor:"#222",

height:45,

width:80,

borderRadius:12,

flexDirection:"row",

alignItems:"center",

justifyContent:"space-around"


},



qtyButton:{


color:"#fff",

fontSize:22


},



quantity:{


color:"#fff",

fontSize:16

},
});



export default BurgerScreen;