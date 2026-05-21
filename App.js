import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';

// ─── Helper ──────────────────────────────────────────────────────────────────
const formatRupiah = (angka) => 'Rp ' + angka.toLocaleString('id-ID');

// ─── Sub-komponen di LUAR App (fix keyboard hilang) ──────────────────────────
const ListHeader = ({
  transaksi,
  keterangan,
  setKeterangan,
  nominal,
  setNominal,
  tambahTransaksi,
  totalSaldo,
}) => {
  const totalMasuk = transaksi
    .filter((t) => t.tipe === 'masuk')
    .reduce((a, t) => a + t.nominal, 0);

  const totalKeluar = transaksi
    .filter((t) => t.tipe === 'keluar')
    .reduce((a, t) => a + t.nominal, 0);

  return (
    <>
      {/* ── Header Saldo ── */}
      <View style={styles.headerSaldo}>
        <Text style={styles.labelSaldo}>Total Saldo</Text>
        <Text style={[styles.nilaiSaldo, totalSaldo < 0 && styles.saldoNegatif]}>
          {formatRupiah(totalSaldo)}
        </Text>

        <View style={styles.ringkasanRow}>
          <View style={styles.ringkasanItem}>
            <Text style={styles.ringkasanLabel}>↑ Pemasukan</Text>
            <Text style={[styles.ringkasanNilai, styles.warnaMasuk]}>
              {formatRupiah(totalMasuk)}
            </Text>
          </View>
          <View style={styles.dividerVertical} />
          <View style={styles.ringkasanItem}>
            <Text style={styles.ringkasanLabel}>↓ Pengeluaran</Text>
            <Text style={[styles.ringkasanNilai, styles.warnaKeluar]}>
              {formatRupiah(totalKeluar)}
            </Text>
          </View>
        </View>
      </View>

      {/* ── Form Input ── */}
      <View style={styles.formContainer}>
        <Text style={styles.formJudul}>Tambah Transaksi</Text>

        <TextInput
          style={styles.input}
          placeholder="Keterangan (contoh: Beli Makan)"
          placeholderTextColor="#9CA3AF"
          value={keterangan}
          onChangeText={setKeterangan}
        />

        <TextInput
          style={styles.input}
          placeholder="Nominal (contoh: 50000)"
          placeholderTextColor="#9CA3AF"
          value={nominal}
          onChangeText={setNominal}
          keyboardType="numeric"
        />

        <View style={styles.tombolRow}>
          <TouchableOpacity
            style={[styles.tombol, styles.tombolMasuk]}
            onPress={() => tambahTransaksi('masuk')}
            activeOpacity={0.8}
          >
            <Text style={styles.tombolTeks}>+ Pemasukan</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tombol, styles.tombolKeluar]}
            onPress={() => tambahTransaksi('keluar')}
            activeOpacity={0.8}
          >
            <Text style={styles.tombolTeks}>- Pengeluaran</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ── Judul Riwayat ── */}
      <View style={styles.riwayatHeader}>
        <Text style={styles.riwayatJudul}>Riwayat Transaksi</Text>
        <Text style={styles.riwayatJumlah}>{transaksi.length} transaksi</Text>
      </View>
    </>
  );
};

const ListKosong = () => (
  <View style={styles.kosongContainer}>
    <Text style={styles.kosongEmoji}>📭</Text>
    <Text style={styles.kosongTeks}>Belum ada transaksi.</Text>
    <Text style={styles.kosongSubteks}>Tambahkan transaksi pertamamu!</Text>
  </View>
);

// ─── Komponen Utama ───────────────────────────────────────────────────────────
export default function App() {
  // ✅ Sesuai clue soal: saldo awal Rp 0 (array kosong)
  const [transaksi, setTransaksi] = useState([]);
  const [keterangan, setKeterangan] = useState('');
  const [nominal, setNominal] = useState('');

  // ✅ Hitung total saldo dengan reduce (sesuai clue soal)
  const totalSaldo = transaksi.reduce((acc, item) => {
    return item.tipe === 'masuk' ? acc + item.nominal : acc - item.nominal;
  }, 0);

  // ✅ Tambah transaksi
  const tambahTransaksi = (tipe) => {
    if (keterangan.trim() === '') {
      Alert.alert('Perhatian', 'Keterangan tidak boleh kosong.');
      return;
    }
    const nominalAngka = parseInt(nominal.replace(/\D/g, ''), 10);
    if (!nominalAngka || nominalAngka <= 0) {
      Alert.alert('Perhatian', 'Masukkan nominal yang valid.');
      return;
    }

    // ✅ Struktur data sesuai clue soal: { id, ket, nominal, tipe }
    const transaksiBar = {
      id: Date.now().toString(),
      ket: keterangan.trim(),
      nominal: nominalAngka,
      tipe: tipe,
    };

    setTransaksi([transaksiBar, ...transaksi]);
    setKeterangan('');
    setNominal('');
  };

  // ✅ Render item: warna HIJAU untuk masuk, MERAH untuk keluar
  const renderItem = ({ item }) => (
    <View style={styles.itemTransaksi}>
      <View style={[styles.ikonWrapper, item.tipe === 'masuk' ? styles.ikonBgMasuk : styles.ikonBgKeluar]}>
        <Text style={[styles.ikonArrow, item.tipe === 'masuk' ? styles.warnaMasuk : styles.warnaKeluar]}>
          {item.tipe === 'masuk' ? '↑' : '↓'}
        </Text>
      </View>

      <View style={styles.infoTransaksi}>
        <Text style={styles.keteranganText}>{item.ket}</Text>
        <Text style={styles.tipeText}>
          {item.tipe === 'masuk' ? 'Pemasukan' : 'Pengeluaran'}
        </Text>
      </View>

      {/* ✅ Conditional styling: hijau = masuk, merah = keluar */}
      <Text
        style={[
          styles.nominalText,
          item.tipe === 'masuk' ? styles.warnaMasuk : styles.warnaKeluar,
        ]}
      >
        {item.tipe === 'masuk' ? '+' : '-'}
        {formatRupiah(item.nominal)}
      </Text>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar backgroundColor="#1D4ED8" barStyle="light-content" />

      {/* App Bar */}
      <View style={styles.appBar}>
        <Text style={styles.appBarJudul}>DompetKu</Text>
        <Text style={styles.appBarSubjudul}>Pencatat Keuangan Pribadi</Text>
      </View>

      {/* ✅ FlatList dengan ListHeaderComponent sebagai elemen (bukan fungsi) */}
      <FlatList
        data={transaksi}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListHeaderComponent={
          <ListHeader
            transaksi={transaksi}
            keterangan={keterangan}
            setKeterangan={setKeterangan}
            nominal={nominal}
            setNominal={setNominal}
            tambahTransaksi={tambahTransaksi}
            totalSaldo={totalSaldo}
          />
        }
        ListEmptyComponent={<ListKosong />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />
    </KeyboardAvoidingView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },

  // App Bar
  appBar: {
    backgroundColor: '#1D4ED8',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 12 : 54,
    paddingBottom: 16,
    paddingHorizontal: 20,
  },
  appBarJudul: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
  },
  appBarSubjudul: {
    color: '#BFDBFE',
    fontSize: 13,
    marginTop: 2,
  },

  // Header Saldo
  headerSaldo: {
    backgroundColor: '#1D4ED8',
    paddingHorizontal: 20,
    paddingBottom: 28,
    paddingTop: 4,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    marginBottom: 16,
  },
  labelSaldo: {
    color: '#BFDBFE',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 4,
  },
  nilaiSaldo: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  saldoNegatif: {
    color: '#FCA5A5',
  },
  ringkasanRow: {
    flexDirection: 'row',
    marginTop: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    padding: 12,
  },
  ringkasanItem: {
    flex: 1,
    alignItems: 'center',
  },
  dividerVertical: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginHorizontal: 8,
  },
  ringkasanLabel: {
    color: '#BFDBFE',
    fontSize: 12,
    marginBottom: 4,
  },
  ringkasanNilai: {
    fontSize: 14,
    fontWeight: '700',
  },

  // Form
  formContainer: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  formJudul: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#111827',
    backgroundColor: '#FAFAFA',
    marginBottom: 10,
  },
  tombolRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  tombol: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  tombolMasuk: {
    backgroundColor: '#16A34A',
  },
  tombolKeluar: {
    backgroundColor: '#DC2626',
  },
  tombolTeks: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },

  // Riwayat Header
  riwayatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  riwayatJudul: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  riwayatJumlah: {
    fontSize: 13,
    color: '#6B7280',
  },

  // Item Transaksi
  listContent: {
    paddingBottom: 32,
  },
  itemTransaksi: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  ikonWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  ikonBgMasuk: {
    backgroundColor: '#DCFCE7',
  },
  ikonBgKeluar: {
    backgroundColor: '#FEE2E2',
  },
  ikonArrow: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 24,
  },
  infoTransaksi: {
    flex: 1,
  },
  keteranganText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  tipeText: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
  },
  nominalText: {
    fontSize: 14,
    fontWeight: '700',
  },
  warnaMasuk: {
    color: '#16A34A',
  },
  warnaKeluar: {
    color: '#DC2626',
  },

  // Kosong
  kosongContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  kosongEmoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  kosongTeks: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '600',
  },
  kosongSubteks: {
    fontSize: 13,
    color: '#9CA3AF',
    marginTop: 4,
  },
});