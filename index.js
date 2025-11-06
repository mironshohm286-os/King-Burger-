const head = document.querySelector("#head")
const img = document.getElementById("start-img")
const container = document.getElementById("container")
let site = document.querySelectorAll("#website button")
let box = document.getElementById("box-bg")
let closeBtn = document.getElementById("close")

const promiseOne = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            head.style.transform = "translateY(0)"
            head.style.opacity = "1"
            resolve()
        }, 500)
    })
}

const promiseTwo = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            container.style.transform = "translateX(0)"
            container.style.opacity = "1"
            resolve()
        }, 500)
    })
}

const promiseThree = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            img.style.transform = "translateX(0)"
            img.style.opacity = "1"
            resolve()
        }, 500)
    })
}

const allPromises = async() => {
    try {
        const task1 = await promiseOne()
        const task2 = await promiseTwo()
        const task3 = await promiseThree()
    } catch(err) {
        console.log(err)
    }
}

allPromises()




site.forEach((btn) => {
    btn.addEventListener('click', () => {
        box.style.display = "block"
    })
})

closeBtn.addEventListener('click', () => {
    box.style.display = "none"
})