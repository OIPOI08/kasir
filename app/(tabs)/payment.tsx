import { View, StyleSheet } from 'react-native'
import { Text, Button, Card } from 'react-native-paper'
import { useRouter, useLocalSearchParams } from 'expo-router'
import { supabase } from '../../lib/supabase'
import { clearCart } from '../../lib/cartstore'

export default function Payment() {
  const router = useRouter()
  const { total } = useLocalSearchParams()

  const handleBayar = async (method: string) => {
    // simpan transaksi
    await supabase.from('transactions').insert([
      {
        total: Number(total),
        payment_method: method
      }
    ])

    clearCart()

    alert(`✅ Pembayaran ${method} berhasil`)

    router.replace('/') // balik ke dashboard
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pembayaran</Text>

      <Card style={styles.card}>
        <Card.Content>
          <Text>Total Bayar:</Text>
          <Text style={styles.total}>Rp {total}</Text>
        </Card.Content>
      </Card>

      <Button
        mode="contained"
        style={styles.btn}
        onPress={() => handleBayar('Cash')}
      >
        Bayar Cash
      </Button>

      <Button
        mode="contained"
        style={styles.btn}
        onPress={() => handleBayar('QRIS')}
      >
        Bayar QRIS
      </Button>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F9FAFB'
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20
  },
  card: {
    marginBottom: 20,
    padding: 10
  },
  total: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2563EB'
  },
  btn: {
    marginBottom: 10,
    backgroundColor: '#2563EB'
  }
})