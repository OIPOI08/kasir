import { useEffect, useState } from 'react'
import { View, FlatList, StyleSheet } from 'react-native'
import { Text, TextInput, Button, Card } from 'react-native-paper'
import { supabase } from '../../lib/supabase'

export default function Produk() {
  const [products, setProducts] = useState<any[]>([])
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')

  const getProducts = async () => {
    const { data } = await supabase.from('products').select('*')
    setProducts(data || [])
  }

  useEffect(() => {
    getProducts()
  }, [])

  const addProduct = async () => {
    if (!name || !price) return alert('Isi semua')

    await supabase.from('products').insert([
      { name, price: parseInt(price), stock: 0 }
    ])

    setName('')
    setPrice('')
    getProducts()
  }

  const deleteProduct = async (id: string) => {
    await supabase.from('products').delete().eq('id', id)
    getProducts()
  }

  // 🔥 UPDATE STOCK
  const updateStock = async (item: any, type: "plus" | "minus") => {
    let newStock = item.stock

    if (type === "plus") {
      newStock = item.stock + 1
    } else {
      if (item.stock <= 0) return // ❌ ga boleh minus
      newStock = item.stock - 1
    }

    await supabase
      .from('products')
      .update({ stock: newStock })
      .eq('id', item.id)

    getProducts()
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Produk (Admin)</Text>

      <TextInput
        placeholder="Nama Produk"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder="Harga"
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
        style={styles.input}
      />

      <Button mode="contained" onPress={addProduct} style={styles.btn}>
        Tambah Produk
      </Button>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ marginTop: 15 }}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Card.Content>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>Rp {item.price}</Text>

              {/* 🔥 STOCK */}
              <Text style={styles.stock}>Stock: {item.stock}</Text>

              <View style={styles.row}>
                <Button
                  mode="outlined"
                  onPress={() => updateStock(item, "minus")}
                >
                  -
                </Button>

                <Button
                  mode="outlined"
                  onPress={() => updateStock(item, "plus")}
                >
                  +
                </Button>
              </View>
            </Card.Content>

            <Card.Actions>
              <Button textColor="red" onPress={() => deleteProduct(item.id)}>
                Hapus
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
  input: {
    marginBottom: 10,
    backgroundColor: '#fff'
  },
  btn: {
    backgroundColor: '#2563EB'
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
  stock: {
    marginTop: 5,
    fontWeight: 'bold'
  },
  row: {
    flexDirection: 'row',
    marginTop: 5,
    gap: 10
  }
})