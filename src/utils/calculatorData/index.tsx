export const calculatorData = [
    {
        key: "del",
        type: "delete"
    },
    {
        key: "AC",
        type: "clear"
    },
    {
        key: "sqrt",
        type: "sqrt"
    },
    {
        key: "/",
        type: "divide"
    },
    {
        key: "7",
        type: "number"
    },
    {
        key: "8",
        type: "number"
    },
    {
        key: "9",
        type: "number"
    },
    {
        key: "x",
        type: "multiply"
    },
    {
        key: "4",
        type: "number"
    },
    {
        key: "5",
        type: "number"
    },
    {
        key: "6",
        type: "number"
    },
    {
        key: "-",
        type: "subtract"
    },
    {
        key: "1",
        type: "number"
    },
    {
        key: "2",
        type: "number"
    },
    {
        key: "3",
        type: "number"
    },
    {
        key: "+",
        type: "add"
    },
    {
        key: "",
        type: ""
    },
    {
        key: "0",
        type: "number"
    },
    {
        key: ",",
        type: "irrational"
    },
    {
        key: "=",
        type: "result"
    },
]

export const calculate = {
    "+": (val1: number, val2: number) => val1+val2,
    "-": (val1: number, val2: number) => val1-val2,
    "x": (val1: number, val2: number) => val1*val2,
    "/": (val1: number, val2: number) => val1/val2
}

export const operations = new Set(["multiply", "add", "subtract", "divide"])
export const simbols = new Set(["x", "+", "-", "/"])