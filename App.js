import React,{useState, useEffect} from 'react';
import { FlatList, StatusBar, Text, TextInput, View, Image, StyleSheet, } from 'react-native';

//Create a new variable named originalData
let originalData = [];

const App = () => {
    const [myData, setMyData] = useState([]);

    //1B
    useEffect(() => {
        //Add fetch() - Exercise 1A
        const myurl = "https://onlinecardappwebservice-owag.onrender.com/allcards"
        fetch(myurl)
            .then((response) => {
                return response.json();
            })
            .then((myJson) => {
                setMyData(myJson);
                originalData=myJson;
            })
    },[])

    const FilterData = (text) => {
        if (text !== '') {
            const searchText = text.toLowerCase();
            let myFilteredData = originalData.filter((item) =>
                item.card_name.toLowerCase().includes(searchText));
            setMyData(myFilteredData);
        } else {
            setMyData(originalData);
        }
    }


    const renderItem = ({item, index}) => {
        return (
            <View style={styles.itemContainer}>

                <Text style={styles.cardName}>{item.card_name}</Text>
                <Image
                    source={{uri: item.card_pic}}
                    style={styles.cardImage}
                />
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar/>
            <Text>Search:</Text>
            <TextInput style={{borderWidth:1}} onChangeText={text=>{FilterData(text)}}/>
            <FlatList data={myData} renderItem={renderItem} />
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
    },
    itemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    cardImage: {
        width: 130,
        height: 180,
    },
    cardName: {
        fontSize: 16,
    },
});

export default App;
