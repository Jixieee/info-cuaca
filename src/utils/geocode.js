const request = require('postman-request')

const geocode = (address, callback) => {
  if (!address) return callback('Lokasi tidak boleh kosong', undefined)

  const url = 'https://nominatim.openstreetmap.org/search?q=' +
    encodeURIComponent(address) + '&format=json&limit=1'

  const options = { url, json: true, headers: { 'User-Agent': 'UTS-Infocuaca-App' } }

  request(options, (error, response) => {
    if (error) return callback('Tidak dapat terkoneksi ke layanan geocode', undefined)
    if (!response.body || response.body.length === 0)
      return callback('Lokasi tidak ditemukan. Coba lokasi lain.', undefined)

    const data = response.body[0]
    callback(undefined, { latitude: data.lat, longitude: data.lon, location: data.display_name })
  })
}

module.exports = geocode