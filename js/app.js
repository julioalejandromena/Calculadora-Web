let currentInput = ''
let currentOperator = ''
let previousInput = ''

const appendNumber = number => {
    currentInput += number
    document.getElementById('display').value = 
    `${previousInput} ${currentOperator} ${currentInput}`
}

const appendOperation = operation => {
    if(currentInput === ''){
        return 
    }

    if(previousInput !== ''){
        calculator()
    }

    currentOperator = operation 
    previousInput = currentInput
    currentInput = ''

    document.getElementById('display').value = 
    `${previousInput} ${currentOperator}`
}

const calculator = () =>{
    if(previousInput === '' || currentInput === ''){
        return 
    }

    let result 
    let prev = parseFloat(previousInput)
    let current = parseFloat(currentInput)

    switch(currentOperator){
        case '+' : 
            result = prev + current
            break
        case '-' : 
            result = prev - current
            break
        case '*' :
            result = prev * current
            break

        case '/' :
            if(current === 0){
                alert('No se puede dividir por cero')
                return 
            }
            result = prev / current 
            break
        default :
            return 
    }

    currentInput = result.toString()
    previousInput = ''
    currentOperator = ''
    document.getElementById('display').value = currentInput


}

const clearDisplay = () => {
    currentInput = ''
    previousInput = ''
    currentOperator = ''
    document.getElementById('display').value = ''
}