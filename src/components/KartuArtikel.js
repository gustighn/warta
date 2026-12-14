
import { Image, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WARNA } from '../constants/warna';

export default function KartuArtikel({ artikel }) {
  return (
    <View style={styles.kartu}>
      <View style={styles.header}>
        <Image
          source={{
            uri: `https://dummyjson.com/icon/${artikel.userId}/64`,
          }}
          style={styles.avatar}
        />

        <View style={styles.infoPenulis}>
          <Text style={styles.labelPenulis}>Penulis artikel</Text>
          <Text style={styles.idPenulis}>
            Pengguna #{artikel.userId}
          </Text>
        </View>
      </View>

      <View style={styles.barisJudul}>
        <Text style={styles.judul} numberOfLines={2}>
          {artikel.title}
        </Text>

        {artikel.reactions.likes > 1000 && (
          <Text style={styles.labelPopuler}>POPULER</Text>
        )}
      </View>

      <Text style={styles.isi} numberOfLines={3}>
        {artikel.body}
      </Text>

      <View style={styles.daftarTag}>
        {artikel.tags.map((tag) => (
          <Text key={tag} style={styles.tag}>
            #{tag}
          </Text>
        ))}
      </View>

      <View style={styles.footer}>
        <View style={styles.statistik}>
          <Ionicons
            name="heart-outline"
            size={18}
            color={WARNA.teksRedup}
          />
          <Text style={styles.teksStatistik}>
            {artikel.reactions.likes}
          </Text>
        </View>

        <View style={styles.statistik}>
          <Ionicons
            name="eye-outline"
            size={18}
            color={WARNA.teksRedup}
          />
          <Text style={styles.teksStatistik}>
            {artikel.views}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  kartu: {
    backgroundColor: WARNA.kartu,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: WARNA.latarGambar,
  },
  infoPenulis: {
    marginLeft: 12,
  },
  labelPenulis: {
    fontSize: 12,
    color: WARNA.teksRedup,
  },
  idPenulis: {
    fontSize: 14,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 2,
  },
  barisJudul: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 8,
  },
  judul: {
    flex: 1,
    fontSize: 17,
    fontWeight: 'bold',
    color: WARNA.teks,
    lineHeight: 23,
  },
  labelPopuler: {
    backgroundColor: '#FFE5E5',
    color: '#D32F2F',
    fontSize: 10,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
  },
  isi: {
    fontSize: 13,
    color: WARNA.teksRedup,
    lineHeight: 20,
    marginBottom: 12,
  },
  daftarTag: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 14,
  },
  tag: {
    backgroundColor: WARNA.utamaMuda,
    color: WARNA.utama,
    fontSize: 11,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    borderTopWidth: 1,
    borderTopColor: WARNA.latarGambar,
    paddingTop: 12,
  },
  statistik: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  teksStatistik: {
    fontSize: 12,
    color: WARNA.teksRedup,
  },
});
