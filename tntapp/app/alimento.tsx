import { Link, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Alimento(){
    const router = useRouter();

    const navToIndex = () =>   {
        router.back();
    }

    //vista
    return(
        <View style={styles.container}>
            <Pressable onPress={navToIndex}>
             <View>
                <Text> Aliemto Screen</Text>
             </View>
            </Pressable>
            <Link href="/">INDEX</Link>
        </View>


    );
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        flexDirection:"column",
        justifyContent:"center",
        alignItems:"center",
        gap: 10,

    }
}); 