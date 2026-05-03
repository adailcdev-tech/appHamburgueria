import {router} from 'expo-router'
import {View,TouchableOpacity,Text,Image,StyleSheet} from 'react-native'
import { prodType } from '../types/outrosType'

type Props ={outros:prodType}

export default function OutrosCard({outros}:Props){

    return(
        <TouchableOpacity style={styles.card}
        onPress={()=>router.push(`/outros/${outros.id}`)}>
            <View style={styles.info}>
                <Text style={styles.titulo}>{outros.titulo}</Text>
                <Text style={styles.preco}>{outros.preco}</Text>
            </View>
            <Image style={styles.imagem} source={outros.imagem} resizeMode='cover' />
        </TouchableOpacity>

    )
}
const styles = StyleSheet.create({
    card:{
     backgroundColor:"#6a6a75",
     borderRadius:16,
     marginHorizontal: 16,
     marginVertical:8,
     elevation: 3,
     shadowColor:"#000",
     shadowOpacity:0.08,
     shadowRadius:8,
     flexDirection:"row",
     alignItems:"center",
     paddingHorizontal:16,
     paddingVertical:12

    },
    info:{flex:1,gap:6},
    titulo:{fontSize:18,fontWeight:"700",color:"#000"},
    preco:{fontSize:16,fontWeight:"600",color:"#000"},
    imagem:{
        width:110,
        height:110,
        borderRadius:12,
        marginLeft:12
    }
})
