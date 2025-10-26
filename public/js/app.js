const form = document.getElementById('weather-form')
const resultBox = document.getElementById('result')

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const address = document.getElementById('address').value
    if (!address) {
      resultBox.innerHTML = '<p style="color:#c62828">Masukkan nama lokasi terlebih dahulu.</p>'
      return
    }
    resultBox.innerHTML = '<p>Memuat data cuaca...</p>'
    fetch('/infocuaca?address=' + encodeURIComponent(address))
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          resultBox.innerHTML = `<p style="color:#c62828">${data.error}</p>`
        } else {
          resultBox.innerHTML = `
            <h3>${data.lokasi}</h3>
            <p>${data.prediksiCuaca}</p>
          `
        }
      }).catch(err => {
        resultBox.innerHTML = '<p style="color:#c62828">Terjadi kesalahan saat mengambil data.</p>'
      })
  })
}