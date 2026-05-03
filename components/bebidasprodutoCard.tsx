import {router} from 'expo-router'
import {View,TouchableOpacity,Text,Image,StyleSheet} from 'react-native'
import { prodType } from '../types/bebidaType'

type Props ={bebida:prodType}

export default function BebidasCard({bebida}:Props){

    return(
        <TouchableOpacity style={styles.card}
        onPress={()=>router.push(`/bebidas/${bebida.id}`)}>
            <View style={styles.info}>
                <Text style={styles.titulo}>{bebida.titulo}</Text>
                <Text style={styles.preco}>{bebida.preco}</Text>
            </View>
            <Image style={styles.imagem} source={bebida.imagem} resizeMode='cover' />
        </TouchableOpacity>

    )
}
const styles = StyleSheet.create({
    card:{
     backgroundColor:"#1a17c4",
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
