# Penanganan Error LixeyBotz

Setiap plugin yang memanggil API atau mengunduh media harus menangkap error dan menampilkan pesan singkat.

Contoh yang benar:

```javascript
let handler = async (m, { text }) => {
  try {
    const data = await lixeyApi('/api/ai/gemini', { text })
    await m.reply(String(data.output || ''))
  } catch (e) {
    throw e?.message || e
  }
}
```

Jangan kirim API key ke chat. Key hanya dibaca dari `config.js`.
Jangan menelan error tanpa pesan ke pengguna.
