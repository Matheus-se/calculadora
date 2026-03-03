import { FlatList, Text, View, StyleSheet, StatusBar } from "react-native";
import CalculatorButton from "../../components/calculatorButton";
import { calculatorData } from "../../utils/calculatorData";

const Calculator = () => {
    return (
        <View>
            <FlatList style={styles.calculatorButtons} 
            numColumns={4} 
            data={calculatorData}
            keyExtractor={(item, index) => item.key + index.toString()} 
            renderItem={({ item }) =>
                <CalculatorButton type={item.type}>
                    <Text style={styles.calculatorItem}>{item.key}</Text>
                </CalculatorButton>

            }>
            </FlatList>
        </View>
    )
}
const styles = StyleSheet.create({
    calculatorButtons: {
        width: 300
    },
    calculatorItem: {
        color: "white",
        fontWeight: 600,
        fontSize: 18
    }
});

export default Calculator;