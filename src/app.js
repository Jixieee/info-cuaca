const path = require('path')
const express = require('express')
const hbs = require('hbs')
require('dotenv').config()

const geocode = require('./utils/geocode')
const forecast = require('./utils/prediksiCuaca')
const getBerita = require('./utils/berita')

const app = express()
const port = process.env.PORT || 3000

const publicDirectory = path.join(__dirname, '..', 'public')
const viewsPath = path.join(__dirname, 'views')
const partialsPath = path.join(viewsPath, 'partials')

app.set('view engine', 'hbs')
app.set('views', viewsPath)
hbs.registerPartials(partialsPath)
app.use(express.static(publicDirectory))

app.get('', (req, res) => {
  res.render('index', { title: 'Aplikasi Info Cuaca & Berita', nama: 'Muhammad Jimmy Al Afif' })
})

app.get('/tentang', (req, res) => {
  res.render('tentang', {
    title: 'Tentang Saya',
    nama: 'Muhammad Jimmy Al Afif',
    deskripsi: 'Saya mahasiswa informatika semester 5, tertarik pada pemrograman jaringan dan web development. Aplikasi ini dibuat untuk tugas UTS.'
  })
})

app.get('/bantuan', (req, res) => {
  res.render('bantuan', { title: 'Bantuan' })
})

app.get('/berita', (req, res) => {
  getBerita((error, berita) => {
    if (error) return res.render('berita', { title: 'Berita Terkini', error })
    res.render('berita', { title: 'Berita Terkini', berita })
  })
})

app.get('/infocuaca', (req, res) => {
  if (!req.query.address) return res.send({ error: 'Kamu harus memasukkan lokasi' })

  geocode(req.query.address, (error, data) => {
    if (error) return res.send({ error })
    const { latitude, longitude, location } = data

    forecast(latitude, longitude, location, (error, dataPrediksi) => {
      if (error) return res.send({ error })
      res.send({ prediksiCuaca: dataPrediksi, lokasi: location, address: req.query.address })
    })
  })
})

app.listen(port, () => {
  console.log('Server berjalan di port ' + port)
})