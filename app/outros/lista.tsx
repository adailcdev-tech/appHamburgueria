import {View,FlatList} from 'react-native'
import {outros} from '../../data/arrayProdutosOutros'
import OutrosCard from '../../components/outrosprodutoCard'

export default function Lista() {
    return(
        <View 
        style={{flex:1,paddingTop:16,backgroundColor:"#d2cfcf"}}>
            <FlatList
            data={outros}
            keyExtractor={(item)=>item.id.toString()}
            renderItem={({item})=>
               ( 
               <OutrosCard outros={item}/>
            ) }
                    />
        </View>
    )}

