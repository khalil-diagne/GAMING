
import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


type Product = {
  id: number;
  name: string;
  price: number;
  desc: string;
  color: string;
  image: string;
};

const PRODUCTS: Product[] = [
  { id: 1, name: 'Casque Gaming RGB', price: 59.99, desc: 'Son surround, micro HD', color: '#1e90ff', image: 'https://cdn.pixabay.com/photo/2016/11/29/09/32/adult-1868750_1280.jpg' },
  { id: 2, name: 'Clavier Mécanique', price: 89.99, desc: 'Switchs rouges, rétroéclairage', color: '#32cd32', image: 'https://cdn.pixabay.com/photo/2017/01/06/19/15/keyboard-1950556_1280.jpg' },
  { id: 3, name: 'Souris Ultra Légère', price: 39.99, desc: 'RGB, 16000 DPI', color: '#ff6347', image: 'https://cdn.pixabay.com/photo/2014/12/27/15/40/mouse-582733_1280.jpg' },
  { id: 4, name: 'Tapis XXL', price: 19.99, desc: 'Antidérapant, grande surface', color: '#ffa500', image: 'https://cdn.pixabay.com/photo/2017/08/06/00/03/mouse-pad-2588352_1280.jpg' },
];

const Assistance = () => {
  const [cart, setCart] = useState<Product[]>([]);

  const addToCart = (product: Product) => {
    setCart((prev) => [...prev, product]);
  };

  const removeFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Boutique Gaming</Text>
      <ScrollView style={{ width: '100%' }} contentContainerStyle={{ alignItems: 'center' }}>
        {PRODUCTS.map((item) => (
          <View key={item.id} style={[styles.card, { backgroundColor: item.color }]}> 
            <Image source={{ uri: item.image }} style={styles.productImage} />
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productDesc}>{item.desc}</Text>
            <Text style={styles.productPrice}>{item.price.toFixed(2)} €</Text>
            <TouchableOpacity style={styles.button} onPress={() => addToCart(item)}>
              <Text style={styles.buttonText}>Ajouter au panier</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
      <View style={styles.cartBar}>
        <Text style={styles.cartText}>Panier : {cart.length} article(s) | Total : {total.toFixed(2)} €</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 8 }}>
          {cart.map((item, idx) => (
            <View key={idx} style={styles.cartItem}>
              <Image source={{ uri: item.image }} style={styles.cartImage} />
              <Text style={styles.cartItemText}>{item.name}</Text>
              <TouchableOpacity onPress={() => removeFromCart(idx)}>
                <Text style={styles.removeBtn}>✕</Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#111',
    paddingTop: 40,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  card: {
    width: 320,
    borderRadius: 16,
    padding: 18,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
    alignItems: 'center',
  },
  productImage: {
    width: 120,
    height: 120,
    borderRadius: 12,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#333',
    borderRadius: 8,
    marginRight: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  cartImage: {
    width: 32,
    height: 32,
    borderRadius: 6,
    marginRight: 6,
    backgroundColor: '#fff',
  },
  cartItemText: {
    color: '#fff',
    fontSize: 14,
    marginRight: 6,
  },
  removeBtn: {
    color: '#ff4444',
    fontWeight: 'bold',
    fontSize: 18,
    marginLeft: 2,
  },
  productName: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  productDesc: {
    color: '#eee',
    fontSize: 15,
    marginBottom: 8,
  },
  productPrice: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'right',
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#222',
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 6,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },
  cartBar: {
    width: '100%',
    backgroundColor: '#222',
    padding: 14,
    position: 'absolute',
    bottom: 0,
    left: 0,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    alignItems: 'center',
  },
  cartText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default Assistance;
