import { useEffect, useState } from 'react'
import { View, FlatList, StyleSheet } from 'react-native'
import { Text, Card, Button } from 'react-native-paper'
import { supabase } from '../../lib/supabase'
import { addToCart } from '../../lib/cartstore'

export default function Dashboard() {
  const [products, setProducts] = useState<any[]>([])

  const getProducts = async () => {
    const { data } = await supabase.from('products').select('*')
    setProducts(data || [])
  }

  useEffect(() => {
    getProducts()
  }, [])

  const handleAdd = (item: any) => {
    // ❌ CEK STOCK
    if (item.stock <= 0) {
      alert(`❌ ${item.name} stock habis`)
      return
    }

    addToCart(item)
    alert(`✅ ${item.name} ditambahkan`)
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📦 Daftar Produk</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Card.Content>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>Rp {item.price}</Text>

              {/* 🔥 STOCK */}
              <Text style={{ color: item.stock === 0 ? 'red' : 'black' }}>
                Stock: {item.stock}
              </Text>
            </Card.Content>

            <Card.Actions>
              <Button
                mode="contained"
                onPress={() => handleAdd(item)}
                disabled={item.stock <= 0} // 🔥 disable kalau habis
                style={styles.btn}
              >
                {item.stock <= 0 ? "Habis" : "+ Tambah"}
              </Button>
            </Card.Actions>
          </Card>
        )}
      />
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
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2563EB',
    marginBottom: 10
  },
  card: {
    marginBottom: 10,
    borderRadius: 12,
    backgroundColor: '#fff'
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold'
  },
  price: {
    color: '#2563EB'
  },
  btn: {
    backgroundColor: '#2563EB'
  }
})