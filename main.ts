basic.forever(function () {
	
})
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        pins.digitalWritePin(DigitalPin.P0, 1)
        basic.pause(5000)
    }
    if (input.lightLevel() <= 100) {
        pins.digitalWritePin(DigitalPin.P0, 1)
    }
    if (input.lightLevel() > 100) {
        pins.digitalWritePin(DigitalPin.P0, 0)
    }
})
