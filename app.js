import React, { useState, createContext, useContext } from 'react';
import { 
  StyleSheet, Text, View, Image, TouchableOpacity, 
  FlatList, ScrollView, SafeAreaView, Dimensions, StatusBar 
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { 
  ShoppingBag, ChevronLeft, Search, Info, 
  MapPin, ClipboardList, User, Clock, Star, Plus, Minus, X 
} from 'lucide-react-native';

const APP_DATA = {
  "categories": [
    { "id": "pizza", "name": "Pizza", "icon": "🍕" },
    { "id": "pasta", "name": "Pasta", "icon": "🍝" },
    { "id": "drinks", "name": "Drinks", "icon": "🥤" }
  ],
  "restaurant": {
    "name": "Papa's Pizza",
    "rating": 4.5,
    "status": "Open",
    "delivery_time": "25 Mins",
    "logo": require('./Logo_Papa\'s_Pizza.jpg')
  },
  "products": [
    {
      "id": "p1",
      "categoryId": "pizza",
      "name": "Italian Supreme",
      "description": "Pizza Sauce, Tomato, Green Pepper, Black Olives, Beef Pepperoni, Mozzarella Cheese.",
      "image": require('./Italian_Supreme.jpg'),
      "basePrice": 19.99,
      "sizes": [
        { "id": "l", "name": "Large 13,5\"", "price": 19.99 },
        { "id": "s", "name": "Small 9,5\"", "price": 10.99 },
        { "id": "m", "name": "Medium 11,5\"", "price": 15.99 }
      ],
      "addons": [
        { "id": "a1", "name": "Extra Cheese", "price": 1.00 },
        { "id": "a2", "name": "Chicken", "price": 1.00 }
      ]
    },
    {
      "id": "p2",
      "categoryId": "pizza",
      "name": "Kimchi BBQ Chicken",
      "description": "Spicy Kimchi, BBQ Chicken breast, Onions, Green Peppers, Mozzarella.",
      "image": require('./Kimchi_BBQ_Chicken.jpg'),
      "basePrice": 19.99,
      "sizes": [
        { "id": "l", "name": "Large 13,5\"", "price": 19.99 },
        { "id": "s", "name": "Small 9,5\"", "price": 10.99 }
      ],
      "addons": [{ "id": "a1", "name": "Extra Cheese", "price": 1.00 }]
    },
    {
      "id": "p3",
      "categoryId": "pizza",
      "name": "Peri-Peri",
      "description": "Peri-Peri chicken, spicy sauce, bell peppers, mozzarella.",
      "image": require('./Peri-Peri_Pizza.jpg'),
      "basePrice": 19.99,
      "sizes": [
        { "id": "l", "name": "Large 13,5\"", "price": 19.99 },
        { "id": "m", "name": "Medium 11,5\"", "price": 15.99 }
      ],
      "addons": [{ "id": "a1", "name": "Extra Cheese", "price": 1.00 }]
    },
    {
      "id": "p4",
      "categoryId": "pasta",
      "name": "Bolognese Pasta",
      "description": "Rich beef ragu, parmesan cheese, and fresh herbs.",
      "image": require('./Pasta_Bolognese.jpg'),
      "basePrice": 12.99,
      "sizes": [
        { "id": "reg", "name": "Regular", "price": 12.99 },
        { "id": "large", "name": "Large", "price": 15.99 }
      ],
      "addons": []
    },
    {
      "id": "p5",
      "categoryId": "drinks",
      "name": "Coca Cola",
      "description": "Classic refreshing cola with ice.",
      "image": require('./cocaCola.jpg'),
      "basePrice": 2.50,
      "sizes": [
        { "id": "330ml", "name": "330ml", "price": 2.50 },
        { "id": "500ml", "name": "500ml", "price": 3.50 }
      ],
      "addons": []
    }
  ]
};

// --- Context for Cart ---
const CartContext = createContext();

const Stack = createNativeStackNavigator();
const { width } = Dimensions.get('window');

// --- Components ---

const ProductCard = ({ product, onPress }) => (
  <TouchableOpacity style={styles.productCard} onPress={() => onPress(product)}>
    <Image source={product.image} style={styles.productImage} />
    <Text style={styles.productName} numberOfLines={2}>{product.name}</Text>
    <Text style={styles.productPrice}>${product.basePrice.toFixed(2)}</Text>
    <TouchableOpacity style={styles.addBtnSmall} onPress={() => onPress(product)}>
        <Text style={styles.addBtnText}>Add</Text>
    </TouchableOpacity>
  </TouchableOpacity>
);

// --- Screens ---

const HomeScreen = ({ navigation }) => {
  const [selectedCat, setSelectedCat] = useState('pizza');
  const { cart } = useContext(CartContext);
  
  const filteredProducts = APP_DATA.products.filter(p => p.categoryId === selectedCat);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity><ChevronLeft color="#333" /></TouchableOpacity>
        <Text style={styles.headerTitle}>Menu</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={{marginRight: 15}}><Search color="#333" /></TouchableOpacity>
          <TouchableOpacity><Info color="#333" /></TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.resCard}>
           <Image source={APP_DATA.restaurant.logo} style={styles.resLogo} />
           <View style={{flex: 1}}>
             <Text style={styles.resName}>{APP_DATA.restaurant.name}</Text>
             <Text style={styles.resSubtitle}>Pizza • Pasta • Drinks</Text>
             <View style={styles.ratingRow}>
                <Star size={14} color="#ff9800" fill="#ff9800" />
                <Text style={styles.resRating}> 4.5 (358)</Text>
             </View>
             <View style={styles.statusRow}>
               <View style={styles.statusOpen}><Text style={styles.statusText}>Open</Text></View>
               <View style={styles.statusTime}><Clock size={12} color="#888" /><Text style={styles.timeText}> 25 Mins</Text></View>
             </View>
           </View>
        </View>

        <View style={styles.catStrip}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {APP_DATA.categories.map(cat => (
              <TouchableOpacity 
                key={cat.id} 
                onPress={() => setSelectedCat(cat.id)}
                style={[styles.catItem, selectedCat === cat.id && styles.catItemActive]}
              >
                <Text style={[styles.catText, selectedCat === cat.id && styles.catTextActive]}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <FlatList
          data={filteredProducts}
          numColumns={2}
          keyExtractor={item => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <ProductCard product={item} onPress={() => navigation.navigate('Order', { product: item })} />
          )}
          contentContainerStyle={styles.productList}
          columnWrapperStyle={styles.columnWrapper}
        />
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}><MapPin color="#8bc34a" /><Text style={[styles.navText, {color: '#8bc34a'}]}>Stores</Text></TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Cart')}>
            <View>
                <ShoppingBag color="#888" />
                {cart.length > 0 && <View style={styles.badge}><Text style={styles.badgeText}>{cart.length}</Text></View>}
            </View>
            <Text style={styles.navText}>Basket</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}><ClipboardList color="#888" /><Text style={styles.navText}>Orders</Text></TouchableOpacity>
        <TouchableOpacity style={styles.navItem}><User color="#888" /><Text style={styles.navText}>Account</Text></TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const OrderScreen = ({ route, navigation }) => {
  const { product } = route.params;
  const { addToCart } = useContext(CartContext);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [qty, setQty] = useState(1);

  const toggleAddon = (addon) => {
    if (selectedAddons.find(a => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter(a => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const totalPrice = (selectedSize.price + selectedAddons.reduce((a, b) => a + b.price, 0)) * qty;

  const handleAdd = () => {
    addToCart({
      ...product,
      cartId: Date.now(),
      selectedSize,
      selectedAddons,
      qty,
      totalPrice
    });
    navigation.goBack();
  };

  return (
    <View style={styles.orderContainer}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.orderHero}>
          <Image source={product.image} style={styles.orderHeroImg} />
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}><ChevronLeft color="#333" /></TouchableOpacity>
        </View>

        <View style={styles.orderDetails}>
            <Text style={styles.orderTitle}>{product.name}</Text>
            <Text style={styles.orderDesc}>{product.description}</Text>

            <Text style={styles.sectionTitle}>Select Size</Text>
            {product.sizes.map(size => (
              <TouchableOpacity key={size.id} style={styles.optionRow} onPress={() => setSelectedSize(size)}>
                <View style={styles.optionLeft}>
                  <View style={[styles.radio, selectedSize.id === size.id && styles.radioActive]}>
                    {selectedSize.id === size.id && <View style={styles.radioInner} />}
                  </View>
                  <Text style={styles.optionName}>{size.name}</Text>
                </View>
                <Text style={styles.optionPrice}>${size.price.toFixed(2)}</Text>
              </TouchableOpacity>
            ))}

            {product.addons.length > 0 && (
              <>
                <Text style={styles.sectionTitle}>Choose Add Ons</Text>
                {product.addons.map(addon => {
                  const isActive = selectedAddons.find(a => a.id === addon.id);
                  return (
                    <TouchableOpacity key={addon.id} style={styles.optionRow} onPress={() => toggleAddon(addon)}>
                      <View style={styles.optionLeft}>
                        <View style={[styles.checkbox, isActive && styles.checkboxActive]}>
                          {isActive && <Text style={{color: 'white', fontSize: 10}}>✓</Text>}
                        </View>
                        <Text style={styles.optionName}>{addon.name}</Text>
                      </View>
                      <Text style={styles.optionPrice}>+${addon.price.toFixed(2)}</Text>
                    </TouchableOpacity>
                  );
                })}
              </>
            )}
        </View>
      </ScrollView>

      <View style={styles.actionBar}>
        <View style={styles.qtyRow}>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => setQty(Math.max(1, qty - 1))}><Minus size={16} color="white" /></TouchableOpacity>
          <Text style={styles.qtyText}>{qty}</Text>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => setQty(qty + 1)}><Plus size={16} color="white" /></TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.submitBtn} onPress={handleAdd}>
          <Text style={styles.submitBtnText}>Add ($ {totalPrice.toFixed(2)})</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const CartScreen = ({ navigation }) => {
  const { cart, removeFromCart } = useContext(CartContext);
  const subtotal = cart.reduce((a, b) => a + b.totalPrice, 0);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><ChevronLeft color="#333" /></TouchableOpacity>
        <Text style={styles.headerTitle}>My Basket</Text>
        <TouchableOpacity><X color="#333" /></TouchableOpacity>
      </View>

      {cart.length === 0 ? (
        <View style={styles.emptyCart}>
          <ShoppingBag size={80} color="#eee" />
          <Text style={styles.emptyText}>Your basket is empty</Text>
        </View>
      ) : (
        <ScrollView style={styles.cartList}>
          {cart.map(item => (
            <View key={item.cartId} style={styles.cartItem}>
              <Image source={item.image} style={styles.cartItemImg} />
              <View style={{flex: 1}}>
                <Text style={styles.cartItemTitle}>{item.name}</Text>
                <Text style={styles.cartItemInfo}>{item.selectedSize.name}{item.selectedAddons.length > 0 ? ', ' + item.selectedAddons.map(a => a.name).join(', ') : ''}</Text>
                <View style={styles.cartItemBottom}>
                   <Text style={styles.cartItemPrice}>${item.totalPrice.toFixed(2)}</Text>
                   <Text style={styles.cartItemQty}>x{item.qty}</Text>
                </View>
              </View>
              <TouchableOpacity onPress={() => removeFromCart(item.cartId)}><X size={20} color="#ccc" /></TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      )}

      {cart.length > 0 && (
        <View style={styles.summaryBox}>
          <View style={styles.summaryRow}><Text style={styles.summaryMuted}>Subtotal</Text><Text style={styles.summaryMuted}>${subtotal.toFixed(2)}</Text></View>
          <View style={styles.summaryRow}><Text style={styles.summaryMuted}>Delivery Fee</Text><Text style={styles.summaryMuted}>$2.00</Text></View>
          <View style={[styles.summaryRow, {marginTop: 10, borderTopWidth: 1, borderColor: '#eee', paddingTop: 10}]}>
            <Text style={styles.totalText}>Total</Text><Text style={styles.totalText}>${(subtotal + 2).toFixed(2)}</Text>
          </View>
          <TouchableOpacity style={styles.checkoutBtn}><Text style={styles.checkoutText}>Checkout</Text></TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

// --- App Entry ---

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => setCart([...cart, item]);
  const removeFromCart = (id) => setCart(cart.filter(i => i.cartId !== id));

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Order" component={OrderScreen} />
          <Stack.Screen name="Cart" component={CartScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </CartContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { padding: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderColor: '#f0f0f0' },
  headerTitle: { fontSize: 18, fontWeight: '700' },
  headerIcons: { flexDirection: 'row' },
  
  resCard: { flexDirection: 'row', padding: 20, gap: 15 },
  resLogo: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#f9f9f9', padding: 10 },
  resName: { fontSize: 20, fontWeight: '700' },
  resSubtitle: { color: '#888', fontSize: 13 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
  resRating: { fontSize: 13, fontWeight: '600' },
  statusRow: { flexDirection: 'row', gap: 10, marginTop: 10 },
  statusOpen: { backgroundColor: '#e8f5e9', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  statusTime: { backgroundColor: '#f5f5f5', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, flexDirection: 'row', alignItems: 'center' },
  statusText: { color: '#4caf50', fontSize: 12, fontWeight: '600' },
  timeText: { color: '#888', fontSize: 12 },

  catStrip: { paddingVertical: 15, borderBottomWidth: 1, borderColor: '#f0f0f0' },
  catItem: { paddingHorizontal: 20, paddingVertical: 8, marginRight: 10 },
  catItemActive: { borderBottomWidth: 2, borderBottomColor: '#8bc34a' },
  catText: { fontSize: 15, fontWeight: '600', color: '#888' },
  catTextActive: { color: '#8bc34a' },

  productList: { paddingHorizontal: 10, paddingBottom: 20 },
  columnWrapper: { justifyContent: 'space-between' },
  productCard: { 
    width: (width - 40) / 2, 
    backgroundColor: '#fff', 
    borderRadius: 20, 
    padding: 12, 
    marginBottom: 15,
    marginHorizontal: 5,
    alignItems: 'center', 
    elevation: 3, 
    shadowColor: '#000', 
    shadowOpacity: 0.05, 
    shadowRadius: 10 
  },
  productImage: { width: '100%', height: 120, borderRadius: 15, marginBottom: 8, resizeMode: 'cover' },
  productName: { fontSize: 13, fontWeight: '700', textAlign: 'center', height: 35, color: '#333' },
  productPrice: { color: '#8bc34a', fontWeight: '700', marginBottom: 8, fontSize: 14 },
  addBtnSmall: { backgroundColor: '#8bc34a', width: '100%', padding: 8, borderRadius: 10, alignItems: 'center' },
  addBtnText: { color: '#fff', fontWeight: '700' },

  bottomNav: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 15, borderTopWidth: 1, borderColor: '#f0f0f0', backgroundColor: '#fff' },
  navItem: { alignItems: 'center', gap: 4 },
  navText: { fontSize: 10, color: '#888', fontWeight: '600' },
  badge: { position: 'absolute', top: -5, right: -10, backgroundColor: '#ff9800', width: 18, height: 18, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '800' },

  orderContainer: { flex: 1, backgroundColor: '#fff' },
  orderHero: { width: '100%', height: 300, position: 'relative' },
  orderHeroImg: { width: '100%', height: '100%' },
  backBtn: { position: 'absolute', top: 50, left: 20, backgroundColor: '#fff', width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', shadowOpacity: 0.1 },
  orderDetails: { marginTop: -20, backgroundColor: '#fff', borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 25 },
  orderTitle: { fontSize: 24, fontWeight: '800', marginBottom: 10 },
  orderDesc: { color: '#888', lineHeight: 20, marginBottom: 25 },
  sectionTitle: { fontSize: 16, fontWeight: '700', backgroundColor: '#f9f9f9', padding: 10, marginHorizontal: -25, marginVertical: 20, paddingLeft: 25 },
  optionRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 15, borderBottomWidth: 1, borderColor: '#eee' },
  optionLeft: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#ddd', alignItems: 'center', justifyContent: 'center' },
  radioActive: { borderColor: '#8bc34a' },
  radioInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#8bc34a' },
  checkbox: { width: 20, height: 20, borderRadius: 4, borderWidth: 2, borderColor: '#ddd', alignItems: 'center', justifyContent: 'center' },
  checkboxActive: { backgroundColor: '#8bc34a', borderColor: '#8bc34a' },
  optionName: { fontSize: 15, fontWeight: '600' },
  optionPrice: { color: '#8bc34a', fontWeight: '700' },

  actionBar: { flexDirection: 'row', padding: 20, paddingTop: 10, paddingBottom: 40, borderTopWidth: 1, borderColor: '#f0f0f0', alignItems: 'center', gap: 15 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f5f5f5', borderRadius: 12, padding: 5, gap: 15 },
  qtyBtn: { width: 35, height: 35, backgroundColor: '#333', borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  qtyText: { fontSize: 18, fontWeight: '800' },
  submitBtn: { flex: 1, backgroundColor: '#8bc34a', padding: 15, borderRadius: 15, alignItems: 'center' },
  submitBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },

  cartList: { flex: 1, padding: 20 },
  cartItem: { flexDirection: 'row', gap: 15, marginBottom: 20, alignItems: 'center' },
  cartItemImg: { width: 70, height: 70, borderRadius: 10 },
  cartItemTitle: { fontSize: 16, fontWeight: '700', marginBottom: 2 },
  cartItemInfo: { fontSize: 12, color: '#888', marginBottom: 5 },
  cartItemBottom: { flexDirection: 'row', justifyContent: 'space-between' },
  cartItemPrice: { color: '#8bc34a', fontWeight: '700' },
  cartItemQty: { fontWeight: '700' },
  emptyCart: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { color: '#aaa', marginTop: 20 },
  summaryBox: { padding: 25, borderTopLeftRadius: 30, borderTopRightRadius: 30, backgroundColor: '#fff', elevation: 15, shadowOpacity: 0.1 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  summaryMuted: { color: '#888' },
  totalText: { fontSize: 20, fontWeight: '800' },
  checkoutBtn: { backgroundColor: '#333', padding: 18, borderRadius: 15, alignItems: 'center', marginTop: 20 },
  checkoutText: { color: '#fff', fontWeight: '700', fontSize: 16 }
});
