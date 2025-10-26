const request = require('postman-request')

const forecast = (latitude, longitude, locationName, callback) => {
  if (!latitude || !longitude) return callback('Koordinat tidak valid', undefined)

  const lat = parseFloat(latitude)
  const lon = parseFloat(longitude)
  if (isNaN(lat) || isNaN(lon)) return callback('Koordinat tidak valid', undefined)

  const query = locationName ? encodeURIComponent(locationName) : `${lat},${lon}`
  const key = process.env.WEATHERSTACK_KEY
  if (!key) return callback('API key WeatherStack belum diset', undefined)

  const url = `http://api.weatherstack.com/current?access_key=${key}&query=${query}`

  request({ url, json: true }, (error, response) => {
    if (error) return callback('Tidak dapat terkoneksi ke layanan WeatherStack', undefined)
    if (!response.body || response.body.error) return callback('Lokasi tidak ditemukan pada WeatherStack', undefined)

    const current = response.body.current
    callback(undefined, `Cuaca: ${current.weather_descriptions[0]}. Suhu: ${current.temperature}°C. Kelembaban: ${current.humidity}%`)
  })
}

module.exports = forecast