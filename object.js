// object freeze & seal
{
    const person = {
        firstName: "Febrian",
        lastName: "Syah"
    }

    Object.freeze(person) // tidak bisa diubah, ditambah dan dihapus

    person.firstName = "Budi"
    person.middleName = "Muhammad"
    delete person.lastName
    console.info(person)
}
{
    const person = {
        firstName: "Febrian",
        lastName: "Syah"
    }

    Object.seal(person) // tidak bisa dihapus dan ditambah

    person.firstName = "Budi"
    person.middleName = "Muhammad"
    delete person.lastName
    console.info(person)
}
// Object Assign
{
    const target = { firstName: "Muhammad" }
    const source = { lastName: "Kurniawan" }

    Object.assign(target, source)
    console.info(target)
    console.info(source)
}
// Object property name & value
{
    const person = {
        firstName: "Febrian",
        lastName: "Syah"
    }

    console.info(Object.values(person))
    console.info(Object.getOwnPropertyNames(person))
}