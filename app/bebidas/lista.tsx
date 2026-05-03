import {View,FlatList} from 'react-native'
import {bebidas} from '../../data/arrayProdutosBebidas'
import BebidaCard from '../../components/bebidasprodutoCard'

export default function Lista() {
    return(
        <View 
        style={{flex:1,paddingTop:16,backgroundColor:"#d2cfcf"}}>
            <FlatList
            data={bebidas}
            keyExtractor={(item)=>item.id.toString()}
            renderItem={({item})=>
               ( 
               <BebidaCard bebida={item}/>
            ) }
                    />
        </View>
    )}

