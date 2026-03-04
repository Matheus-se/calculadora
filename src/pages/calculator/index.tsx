import { FlatList, Text, View, StyleSheet, StatusBar } from "react-native";
import {useState} from "react";
import CalculatorButton from "../../components/calculatorButton";
import { calculatorData } from "../../utils/calculatorData";

const Calculator = () => {
    const [operationsStack, setOperationsStack] = useState([])

    return (
        <View>
            <View style={styles.resultBox}>
                <Text style={styles.result}>{operationsStack.join("") || "0"}</Text>
            </View>
            <FlatList style={styles.calculatorButtons} 
            numColumns={4} 
            data={calculatorData}
            keyExtractor={(item, index) => item.key + index.toString()} 
            renderItem={({ item }) =>
                <CalculatorButton setOperationsStack={setOperationsStack} operationsStack={operationsStack} type={item.type} value={item.key}/>
            }>
            </FlatList>
        </View>
    )
}
const styles = StyleSheet.create({
    calculatorButtons: {
        width: 300
    },
    resultBox: {
        display: "flex",
        alignItems: "flex-end",
        margin: 10
    },
    result: {
        fontSize: 22,
        fontWeight: "600"
    }
});

export default Calculator;