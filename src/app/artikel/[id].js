import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LayarError, LayarMemuat } from '../../components/LayarStatus';
import { WARNA } from '../../constants/warna';
import { ambilDetailArtikel, ambilKomentarArtikel } from '../../lib/api';

export default function DetailArtikel() {
  const { id } = useLocalSearchParams();
  const [artikel, setArtikel] = useState(null);
  const [komentar, setKomentar] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [pesanError, setPesanError] = useState('');

  async function muatDetail() {
    setMemuat(true);
    setPesanError('');
    try {
      const [dataArtikel, dataKomentar] = await Promise.all([
        ambilDetailArtikel(id),
        ambilKomentarArtikel(id),
      ]);
      setArtikel(dataArtikel);
      setKomentar(dataKomentar);
    } catch (error) {
      setPesanError(error.message);
    } finally {
      setMemuat(false);
    }
  }

  useEffect(() => {
    muatDetail();
  }, [id]);

  if (memuat) {
    return <LayarMemuat />;
  }

  if (pesanError) {
    return <LayarError pesan={pesanError} onCobaLagi={muatDetail} />;
  }

  return (
    <ScrollView style={styles.layar} contentContainerStyle={styles.isi}>
      {/* Info Penulis */}
      <View style={styles.barisPenulis}>
        <Image
          source={{ uri: `https://dummyjson.com/icon/${artikel.userId}/64` }}
          style={styles.avatar}
        />
        <Text style={styles.namaPenulis}>Penulis #{artikel.userId}</Text>
      </View>

      {/* Judul dan Daftar Tag */}
      <Text style={styles.judul}>{artikel.title}</Text>
      <View style={styles.daftarTag}>
        {artikel.tags.map((tag) => (
          <Text key={tag} style={styles.tag}>
            #{tag}
          </Text>
        ))}
      </View>

      {/* Isi Lengkap Artikel */}
      <Text style={styles.body}>{artikel.body}</Text>

      {/* Statistik Suka, Tidak Suka, dan Dilihat */}
      <View style={styles.kotakStatistik}>
        <View style={styles.itemStatistik}>
          <Ionicons name="heart-outline" size={20} color={WARNA.favorit} />
          <Text style={styles.angkaStatistik}>{artikel.reactions.likes}</Text>
          <Text style={styles.labelStatistik}>Suka</Text>
        </View>

        <View style={styles.itemStatistik}>
          <Ionicons name="thumbs-down-outline" size={20} color={WARNA.teksRedup} />
          <Text style={styles.angkaStatistik}>{artikel.reactions.dislikes}</Text>
          <Text style={styles.labelStatistik}>Tidak Suka</Text>
        </View>

        <View style={styles.itemStatistik}>
          <Ionicons name="eye-outline" size={20} color={WARNA.utama} />
          <Text style={styles.angkaStatistik}>{artikel.views}</Text>
          <Text style={styles.labelStatistik}>Dilihat</Text>
        </View>
      </View>

      {/* Tantangan: Daftar Komentar */}
      <View style={styles.bagianKomentar}>
        <Text style={styles.subjudul}>Komentar ({komentar.length})</Text>
        {komentar.length === 0 ? (
          <Text style={styles.komentarKosong}>Belum ada komentar.</Text>
        ) : (
          komentar.map((item) => (
            <View key={item.id} style={styles.kartuKomentar}>
              <Text style={styles.pengirimKomentar}>{item.user.fullName}</Text>
              <Text style={styles.isiKomentar}>{item.body}</Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: WARNA.kartu,
  },
  isi: {
    padding: 20,
    paddingBottom: 40,
  },
  barisPenulis: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: WARNA.latarGambar,
  },
  namaPenulis: {
    fontSize: 14,
    fontWeight: '600',
    color: WARNA.teksRedup,
  },
  judul: {
    fontSize: 22,
    fontWeight: 'bold',
    color: WARNA.teks,
    lineHeight: 30,
    marginBottom: 12,
  },
  daftarTag: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 20,
  },
  tag: {
    backgroundColor: WARNA.utamaMuda,
    color: WARNA.utama,
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    overflow: 'hidden',
  },
  body: {
    fontSize: 15,
    lineHeight: 24,
    color: WARNA.teks,
    marginBottom: 24,
  },
  kotakStatistik: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: WARNA.latar,
    borderRadius: 14,
    paddingVertical: 14,
    marginBottom: 24,
  },
  itemStatistik: {
    alignItems: 'center',
    gap: 4,
  },
  angkaStatistik: {
    fontSize: 16,
    fontWeight: 'bold',
    color: WARNA.teks,
  },
  labelStatistik: {
    fontSize: 12,
    color: WARNA.teksRedup,
  },
  bagianKomentar: {
    borderTopWidth: 1,
    borderTopColor: WARNA.garis,
    paddingTop: 18,
  },
  subjudul: {
    fontSize: 16,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginBottom: 12,
  },
  komentarKosong: {
    fontSize: 14,
    color: WARNA.teksRedup,
    fontStyle: 'italic',
  },
  kartuKomentar: {
    backgroundColor: WARNA.latar,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  pengirimKomentar: {
    fontSize: 13,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginBottom: 4,
  },
  isiKomentar: {
    fontSize: 14,
    color: WARNA.teksRedup,
    lineHeight: 20,
  },
});