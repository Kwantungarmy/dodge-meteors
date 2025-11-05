let where = 0
let newmetor = 0
input.onButtonPressed(Button.A, function () {
    where += -1
})
input.onButtonPressed(Button.B, function () {
    where += 1
})
basic.forever(function () {
    if (where > 4) {
        where = 4
    }
    if (where < 0) {
        where = 0
    }
})
basic.forever(function () {
    led.unplot(where + 1, 0)
    led.unplot(where - 1, 0)
    led.unplot(where - 2, 0)
    led.unplot(where + 2, 0)
})
basic.forever(function () {
    led.toggle(where, 0)
})
loops.everyInterval(750, function () {
    newmetor = randint(0, 5)
    led.plot(newmetor, 4)
})
