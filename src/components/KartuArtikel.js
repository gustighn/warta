import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WARNA } from '../constants/warna';

export default function KartuArtikel({
  artikel,
  disukai,
  onTekan,
  onTekanSuka,
}) {
  const jumlahSuka = artikel.reactions.likes + (disukai ? 1 : 0);

  return (
    <Pressable style={styles.kartu} onPress={onTekan}>
      <View style={styles.barisPenulis}>
        <Image
          source={{ uri: `https://dummyjson.com/icon/${artikel.userId}/64` }}
          style={styles.avatar}
        />
        <Text style={styles.namaPenulis}>Penulis #{artikel.userId}</Text>

        {artikel.reactions.likes > 1000 && (
          <View style={styles.badgePopuler}>
            <Text style={styles.teksBadgePopuler}>Populer</Text>
          </View>
        )}
      </View>

      <Text style={styles.judul} numberOfLines={2}>
        {artikel.title}
      </Text>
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

      <View style={styles.barisBawah}>
        <Pressable
          style={styles.tombolSuka}
          onPress={onTekanSuka}
          hitSlop={8}
        >
          <Ionicons
            name={disukai ? 'heart' : 'heart-outline'}
            size={20}
            color={disukai ? WARNA.favorit : WARNA.teksRedup}
          />
          <Text
            style={[
              styles.teksStatistik,
              disukai && { color: WARNA.favorit, fontWeight: 'bold' },
            ]}
          >
            {jumlahSuka}
          </Text>
        </Pressable>

        <View style={styles.infoViews}>
          <Ionicons name="eye-outline" size={18} color={WARNA.teksRedup} />
          <Text style={styles.teksStatistik}>{artikel.views}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kartu: {
    backgroundColor: WARNA.kartu,
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.06)',
  },
  barisPenulis: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: WARNA.latarGambar,
  },
  namaPenulis: {
    fontSize: 12,
    fontWeight: '600',
    color: WARNA.teksRedup,
    flex: 1,
  },
  badgePopuler: {
    backgroundColor: WARNA.utamaMuda,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  teksBadgePopuler: {
    fontSize: 11,
    fontWeight: 'bold',
    color: WARNA.utama,
  },
  judul: {
    fontSize: 16,
    fontWeight: 'bold',
    color: WARNA.teks,
    lineHeight: 22,
    marginBottom: 6,
  },
  isi: {
    fontSize: 14,
    color: WARNA.teksRedup,
    lineHeight: 20,
    marginBottom: 12,
  },
  daftarTag: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 14,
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
  barisBawah: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: WARNA.garis,
    paddingTop: 10,
  },
  tombolSuka: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  infoViews: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  teksStatistik: {
    fontSize: 13,
    color: WARNA.teksRedup,
  },
});