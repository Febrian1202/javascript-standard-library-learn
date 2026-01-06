{

    const array = ["Muhammad", "Febrian", "Syah"]

    array.forEach((value, index) => console.info(`${index} : ${value}`)) // array loop

}
// array queue (first in first out)
{

    const queue = []

    queue.push("Laptop")
    queue.push("Mouse")
    queue.push("Keyboard")

    console.info(queue.shift())
    console.info(queue.shift())
    console.info(queue.shift())
    console.info(queue)

}
// array stack (Last In First Out)
{
    const stack = []

    stack.push("Laptop")
    stack.push("Mouse")
    stack.push("Keyboard")

    console.info(stack.pop())
    console.info(stack.pop())
    console.info(stack.pop())
}
// array search
{
    const source = [1, 2, 3, 4, 5, 1, 2, 3, 4, 5]

    console.info(source.find(value => value > 3))
    console.info(source.findIndex(value => value > 3))
    console.info(source.includes(6))
    console.info(source.indexOf(5))
    console.info(source.lastIndexOf(5))
}
// array filter
{
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

    const ganjil = numbers.filter(value => value % 2 === 1)
    const genap = numbers.filter(value => value % 2 === 0)

    console.info(numbers)
    console.info(ganjil)
    console.info(genap)
}
// array transform
{
    const names = ["Muhammad", "Febrian", "Syah"]
    const namesUpper = names.map(value => value.toUpperCase())
    console.info(namesUpper)

    const nameReduce = names.reduce((before, value) => before + " " + value)
    console.info(nameReduce)

    const nameReduceRight = names.reduceRight((before, value) => before + " " + value)
    console.info(nameReduceRight)

    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    const total = numbers.reduce((before, value) => before + value)
    console.info(total)
}