const input = "12345"
const number = Number(input)
console.log(typeof input)
console.log(typeof number)
console.log(number)

console.log(Number("Salah"))

console.info(Number.MIN_VALUE)
console.info(Number.MAX_VALUE)
console.info(Number.MAX_SAFE_INTEGER)
console.info(Number.MIN_SAFE_INTEGER)
console.info(Number.NaN)

const data = Number("123456")
console.log(Number.isNaN(data))
console.log(Number.isInteger(data))

console.info(data.toString(2))
console.info(data.toLocaleString("id-ID"))
console.info(data.toLocaleString("en-US"))