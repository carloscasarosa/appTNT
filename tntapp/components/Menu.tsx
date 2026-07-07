import AntDesign from "@expo/vector-icons/AntDesign";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { View, Text, StyleSheet} from "react-native";

export default function Menu(){
    return(
        <View style={styles.header}>
                <AntDesign name="menu" size={24} color="black" />
                <Text style={styles.listTitle}> Digital Epicurean</Text>
                <FontAwesome name="user-circle-o" size={24} color="black" />
              </View>
    )

}


const styles = StyleSheet.create({
    header: {                   //stilos del menu
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    paddingVertical: 50,
    paddingHorizontal: 10,
    paddingBottom:10,
    // paddingTop:0,
  },
  
  listTitle: {
    fontSize: 24,
    fontWeight: "700",
  },
});

