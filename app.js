const request = require('request')

const country = process.argv[2]

if (!country) {
    return console.log("Please provide a country name")
}

const url = `http://api.weatherapi.com/v1/current.json?key=2588eb89eb2547a1817235724262302&q=${country}`

request ({url, json: true}, (error, response) => {
    if (error) {
        console.log('Unable to connect to weather service')
    } else if (response.body.error) {
        console.log(response.body.error.message)
    } else {
        console.log(`Latitude is ${response.body.location.lat} and longitude is ${response.body.location.lon}`)
        console.log(`It is currently temp_c ${response.body.current.temp_c} ......... temp_f ${response.body.current.temp_f} `)
}
})