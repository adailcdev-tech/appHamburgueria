import {View,FlatList} from 'react-native'
import {pizzas} from '../../data/arrayProdutospizza'
import PizzaCard from '../../components/pizzaprodutoCard'

export default function Lista() {
    return(
        <View 
        style={{flex:1,paddingTop:16,backgroundColor:"#d2cfcf"}}>
            <FlatList
            data={pizzas}
            keyExtractor={(item)=>item.id.toString()}
            renderItem={({item})=>
               ( 
               <PizzaCard pizza={item}/>
            ) }
                    />
        </View>
    )}

