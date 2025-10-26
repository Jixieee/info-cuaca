const request = require('postman-request')

const getBerita = (callback) => {
  const key = process.env.MEDIASTACK_KEY
  if (!key) return callback('API key MediaStack belum diset', undefined)

  const url = `https://api.mediastack.com/v1/news?access_key=${key}&limit=6`

  request({ url, json: true }, (error, response) => {
    if (error) return callback('Tidak dapat terkoneksi ke layanan MediaStack', undefined)
    if (!response.body || response.body.error) {
      console.log('DEBUG MediaStack Response:', response && response.body)
      return callback('Gagal mengambil data berita', undefined)
    }
    if (!response.body.data || response.body.data.length === 0)
      return callback('Tidak ada berita ditemukan', undefined)

    const berita = response.body.data.map(item => ({
      title: item.title,
      description: item.description,
      url: item.url,
      source: item.source
    }))

    callback(undefined, berita)
  })
}

module.exports = getBerita