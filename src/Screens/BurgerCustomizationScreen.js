import {
View,
Text,
StyleSheet,
TouchableOpacity,
ScrollView
} from "react-native";

import {useState,useContext} from "react";

import {CartContext} from "../context/CartContext";



function BurgerCustomizationScreen({navigation, route}){


const burger = route.params.burger;

const [selectedItems,setSelectedItems] = useState([]);

const [total,setTotal] = useState(burger.price);

const {addToCart}=useContext(CartContext);


const addons = [

{
name:"Extra Onion",
price:20
},

{
name:"Tomato",
price:15
},

{
name:"Caramelized Onion",
price:30
},

{
name:"Jalapenos",
price:25
}

];


const dips = [

{
name:"Indian Salsa",
price:25
},

{
name:"Caribbean Jerk Sauce",
price:35
},

{
name:"Mint Mayo",
price:20
},

{
name:"Peri Peri Ketchup",
price:20
}

];



function toggleItem(item){

const exists = selectedItems.find(
x=>x.name === item.name
);


if(exists){


setSelectedItems(
selectedItems.filter(
x=>x.name !== item.name
)
);


setTotal(
total - item.price
);


}

else{


setSelectedItems([
...selectedItems,
item
]);


setTotal(
total + item.price
);


}

}



function resetCustomization(){

setSelectedItems([]);

setTotal(burger.price);

}



function addItem(){


addToCart({

...burger,

customizations:selectedItems,

finalPrice:total

});


navigation.goBack();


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



<Text style={styles.headerTitle}>
Home
</Text>



<TouchableOpacity
onPress={resetCustomization}
>

<Text style={styles.reset}>
Reset
</Text>

</TouchableOpacity>


</View>


<ScrollView>


<Text style={styles.title}>
Customize your {burger.name}
</Text>



<Text style={styles.heading}>
Add Ons
</Text>



{
addons.map(item=>(


<TouchableOpacity

key={item.name}

style={styles.row}

onPress={()=>toggleItem(item)}

>


<Text>
{item.name}
</Text>


<View style={styles.rightSide}>


<Text>
+ ₹{item.price}
</Text>


<View

style={[
styles.checkbox,

selectedItems.find(
x=>x.name===item.name
)
&& styles.checked

]}

>


{
selectedItems.find(
x=>x.name===item.name
)

&&

<Text style={styles.tick}>
✓
</Text>

}


</View>


</View>


</TouchableOpacity>

))}

<Text style={styles.heading}>
Choose Your Dip
</Text>



{
dips.map(item=>(


<TouchableOpacity
key={item.name}
style={styles.row}
onPress={()=>toggleItem(item)}
>


<Text>
{item.name}
</Text>


<View style={styles.rightSide}>


<Text>
+ ₹{item.price}
</Text>


<View

style={[
styles.checkbox,

selectedItems.find(
x=>x.name===item.name
)
&& styles.checked

]}

>


{
selectedItems.find(
x=>x.name===item.name
)

&&

<Text style={styles.tick}>
✓
</Text>

}


</View>


</View>


</TouchableOpacity>


))
}




</ScrollView>




<View style={styles.bottom}>


<Text style={styles.price}>
₹{total}
</Text>



<TouchableOpacity
style={styles.button}
onPress={addItem}
>


<Text style={styles.btnText}>
Add Item to the Cart
</Text>


</TouchableOpacity>


</View>


</View>


)

}



const styles=StyleSheet.create({

container:{
flex:1,
backgroundColor:"#fff"
},

title:{
fontSize:22,
fontWeight:"bold",
padding:20
},

heading:{
fontSize:18,
fontWeight:"bold",
margin:20
},


row:{
flexDirection:"row",
justifyContent:"space-between",
padding:18,
marginHorizontal:15,
backgroundColor:"#fafafa",
marginBottom:10,
borderRadius:12
},


bottom:{
position:"absolute",
bottom:0,
width:"100%",
flexDirection:"row",
justifyContent:"space-between",
padding:20,
backgroundColor:"#fff"
},


button:{
backgroundColor:"#ff9800",
padding:15,
borderRadius:10
},

btnText:{
color:"#fff",
fontWeight:"bold"
},

price:{
fontSize:22,
fontWeight:"bold"
},

header:{
height:60,
flexDirection:"row",
alignItems:"center",
justifyContent:"space-between",
paddingHorizontal:20
},


back:{
fontSize:28
},


headerTitle:{
fontSize:18,
fontWeight:"700"
},


reset:{
color:"#ff9800",
fontWeight:"700"
},


rightSide:{
flexDirection:"row",
alignItems:"center",
gap:15
},


checkbox:{
height:20,
width:20,
borderWidth:1,
borderColor:"#aaa",
justifyContent:"center",
alignItems:"center"
},


checked:{
backgroundColor:"#1fa84b",
borderColor:"#1fa84b"
},


tick:{
color:"#fff",
fontWeight:"bold"
}
})


export default BurgerCustomizationScreen;