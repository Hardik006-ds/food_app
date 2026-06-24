import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from "react-native";

function CategoriesScreen({ navigation }) {
  const categories = [
    { id: "1", name: "Burger", image: require("../../assets/burger.png") },
    { id: "2", name: "Donut", image: require("../../assets/donut.png") },
    { id: "3", name: "Cake", image: require("../../assets/cake.png") },
    { id: "4", name: "Chicken", image: require("../../assets/chicken.png") },
    { id: "5", name: "Roll", image: require("../../assets/roll.png") },
    { id: "6", name: "Hot Dog", image: require("../../assets/hotdog.png") },
    { id: "7", name: "Cupcake", image: require("../../assets/cupcake.png") },
    { id: "8", name: "Rice", image: require("../../assets/rice.png") },
    { id: "9", name: "Sushi", image: require("../../assets/sushi.png") },
    { id: "10", name: "Pizza", image: require("../../assets/pizza.png") },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.back}>←</Text>
        <Text style={styles.title}>Categories</Text>
      </View>

    <FlatList
      data={categories}
      numColumns={3}
      showsVerticalScrollIndicator={false}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
      <TouchableOpacity
        style={styles.item}
        onPress={() => {
        if(item.name==="Burger"){
        navigation.navigate("Burger")
        }
        }}
    >
    <View style={styles.circle}>
      <Image
        source={item.image}
        style={styles.image}
      />
   </View>

      <Text style={styles.name}>
        {item.name}
      </Text>
    </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  header: {
    height: 60,
    backgroundColor: "#ff9800",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  back: {
    fontSize: 24,
    color: "#fff",
  },

  title: {
    fontSize: 20,
    color: "#fff",
    marginLeft: 90,
    fontWeight: "600",
  },

  item: {
    width: "33.3%",
    alignItems: "center",
    marginVertical: 20,
  },

  circle: {
    width: 75,
    height: 75,
    borderRadius: 40,
    backgroundColor: "#f3f3f3",
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    width: 55,
    height: 55,
  },

  name: {
    marginTop: 10,
    fontSize: 14,
    textAlign: "center",
  },
});

export default CategoriesScreen;