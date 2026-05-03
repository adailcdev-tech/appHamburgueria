import {View,FlatList} from 'react-native'
import {doces} from '../../data/arrayProdutosDoces'
import DoceCard from '../../components/doceprodutoCard'

export default function Lista() {
    return(
        <View 
        style={{flex:1,paddingTop:16,backgroundColor:"#8015b5"}}>
            <FlatList
            data={doces}
            keyExtractor={(item)=>item.id.toString()}
            renderItem={({item})=>
               ( 
                <DoceCard doce={item} />  
            ) }
                    />
        </View>
    )}

