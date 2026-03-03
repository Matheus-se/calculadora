import { ReactElement } from "react"
import { TouchableOpacity } from "react-native"
import { StyleSheet} from 'react-native';

const CalculatorButton = ({children, type}: {children: ReactElement, type: string}) => {
    return (
        <TouchableOpacity style={styles.calculatorButton}>{children}</TouchableOpacity>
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
});

export default CalculatorButton;