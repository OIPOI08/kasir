import { Tabs } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{
        title: 'Home',
        tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} />
      }} />

      <Tabs.Screen name="kasir" options={{
        title: 'Kasir',
        tabBarIcon: ({ color }) => <Ionicons name="cart" size={24} color={color} />
      }} />

      <Tabs.Screen name="produk" options={{
        title: 'Produk',
        tabBarIcon: ({ color }) => <Ionicons name="cube" size={24} color={color} />
      }} />
    </Tabs>
  )
}