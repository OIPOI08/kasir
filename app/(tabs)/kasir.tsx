import { useEffect, useState } from 'react'
import { View, StyleSheet } from 'react-native'
import { Text, Button } from 'react-native-paper'
import { useRouter } from 'expo-router'
import { getCart, subscribe, removeFromCart } from '../../lib/cartstore'

export default function Kasir() {
  const [cart, setCart] = useState<any[]>([])
  const router = useRouter()

  useEffect(() => {
    setCart(getCart())

    subscribe((newCart: any[]) => {
      setCart([...newCart])
    })
  }, [])

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0)

  const checkout = () => {
    if (cart.length === 0) return alert('Cart kosong')

    // 👉 pindah ke halaman pembayaran
    router.push({
      pathname: '/payment',
      params: { total }
    })
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kasir</Text>

      {cart.map(item => (
        <View key={item.id} style={styles.item}>
          <Text>
            {item.name} x{item.qty}
          </Text>

          <Button onPress={() => removeFromCart(item.id)}>
            Hapus
          </Button>
        </View>
      ))}

      <Text style={styles.total}>Total: Rp {total}</Text>

      <Button
        mode="contained"
        onPress={checkout}
        style={styles.btn}
      >
        Checkout
      </Button>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#F9FAFB'
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2563EB',
    marginBottom: 10
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5
  },
  total: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 10,
    color: '#2563EB'
  },
  btn: {
    backgroundColor: '#2563EB'
  }
})