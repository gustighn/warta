const ALAMAT_API = 'https://dummyjson.com';

// Mengambil daftar artikel dari API
export async function ambilDaftarArtikel() {
  const respons = await fetch(`${ALAMAT_API}/posts`);
  if (!respons.ok) {
    throw new Error(`Server membalas dengan kode ${respons.status}`);
  }
  const data = await respons.json();
  return data.posts;
}

// Mengambil detail satu artikel berdasarkan id
export async function ambilDetailArtikel(id) {
  const respons = await fetch(`${ALAMAT_API}/posts/${id}`);
  if (!respons.ok) {
    throw new Error(`Server membalas dengan kode ${respons.status}`);
  }
  return await respons.json();
}

// Tantangan: Mengambil daftar komentar untuk satu artikel
export async function ambilKomentarArtikel(id) {
  const respons = await fetch(`${ALAMAT_API}/posts/${id}/comments`);
  if (!respons.ok) {
    throw new Error(`Server membalas dengan kode ${respons.status}`);
  }
  const data = await respons.json();
  return data.comments;
}