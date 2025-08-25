

const valid1 = [4, 5, 3, 9, 6, 7, 7, 9, 0, 8, 0, 1, 6, 8, 0, 8];
const valid2 = [5, 5, 3, 5, 7, 6, 6, 7, 6, 8, 7, 5, 1, 4, 3, 9];
const invalid1 = [4, 5, 3, 2, 7, 7, 8, 7, 7, 1, 0, 9, 1, 7, 9, 5];
const invalid2 = [5, 7, 9, 5, 5, 9, 3, 3, 9, 2, 1, 3, 4, 6, 4, 3];
const invalid5 = [5, 3, 8, 2, 0, 1, 9, 7, 7, 2, 8, 8, 3, 8, 5, 4];
const arr = [valid1, valid2,invalid1, invalid2, invalid5]

//this function checks if the provided credit card number is valid or not

function validateCred(valid1){
    let result = []
    let popped_value = valid1[valid1.length - 1]
    let sum = 0;
    for(let i = valid1.length - 2; i >= 0; i--){
        if (i%2===0){
            valid1[i]*2
            if (valid1[i]*2 > 9){
                result.push((valid1[i]*2) - 9)
            } else {
                result.push(valid1[i]*2)
            }
        } else if (i%2!==0){
            result.push(valid1[i])
        }
    }
    for (let i = 0; i < result.length; i++){
        sum += result[i]
    }
    if ((sum+popped_value)%10 === 0){
        return true
    } else {
        return false
    }
}

//console.log(validateCred([6, 0, 1, 1, 1, 2, 7, 9, 6, 1, 7, 7, 7, 9, 3, 5]))

//this function returns the invalid card numbers, and the companies that they belong to

function findInvalidCards(batch){
    let invalid_cards = []
    let invalid_company = []
    for (let i = 0; i < batch.length; i++){
            if (validateCred(batch[i]) === false){
                invalid_cards.push(batch[i])
            }
    }
    console.log(invalid_cards)
    for (let i = 0;i < invalid_cards.length; i++){
        if (invalid_cards[i][0] === 3){
            invalid_company.push('Amex (American Express)')
        } else if (invalid_cards[i][0] === 4){
            invalid_company.push('Visa')
        } else if (invalid_cards[i][0] === 5) {
            invalid_company.push('Mastercard')
        } else if (invalid_cards[i][0] === 6){
            invalid_company.push('Discover')
        } else {
            console.log('Company not found')
        }
    }
    console.log(invalid_company)
  }

console.log(findInvalidCards(arr))

