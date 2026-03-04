import { ReactElement } from "react"
import { Text, TouchableOpacity } from "react-native"
import { StyleSheet } from 'react-native';
import { calculate, operations, simbols } from "../utils/calculatorData";

const CalculatorButton = ({ value, type, setOperationsStack, operationsStack }: { value: string, type: string, setOperationsStack: any, operationsStack: string[] }) => {
  const calculateOperations = () => {
    if (type == "number") {
      if (operationsStack.length > 0 && !simbols.has(operationsStack[operationsStack.length - 1])) {
        setOperationsStack((prev: string[]) => {
          const prevNum = operationsStack.pop();
          return [...prev, prevNum + value]
        })
      }
      else {
        setOperationsStack((prev: string[]) => [...prev, value])
      }
      return
    }
    if ((operations.has(type) && !simbols.has(operationsStack[operationsStack.length - 1]))) {
      setOperationsStack((prev: string[]) => [...prev, value])
      return
    }
    console.log(operationsStack)
    if (type == "result") {
      let operationsCopy = [...operationsStack];

      while (operationsCopy.length > 1) {
        const val2 = parseFloat(operationsCopy.pop()!);
        const operation = operationsCopy.pop()!;
        const val1 = parseFloat(operationsCopy.pop()!);

        const result = calculate[operation as keyof typeof calculate](val1, val2);

        operationsCopy.push(result.toString());
      }

      setOperationsStack([operationsCopy[0]]);
      return
    }

    if (type == "clear") {
      setOperationsStack(() => [])
    }
  }

  return (
    <TouchableOpacity onPress={() => calculateOperations()} style={styles.calculatorButton}>
      <Text style={styles.calculatorItem}>{value}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  calculatorButton: {
    flex: 1,
    aspectRatio: 1,
    margin: 2,
    borderRadius: "100%",
    backgroundColor: "orange",
    fontWeight: "600",
    textAlign: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  calculatorItem: {
    color: "white",
    fontWeight: 600,
    fontSize: 18
  }
});

export default CalculatorButton;