import 'react-native-get-random-values';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { usePowerSync, useQuery } from '@powersync/react';
import { Product } from '../powersync/AppSchema';
import { v4 as uuid } from 'uuid';

const ProductsScreen = () => {
  const powerSync = usePowerSync();
  const [productName, setProductName] = useState('');

  const { data: products } = useQuery<Product>('SELECT * FROM products');

  const addProduct = async () => {
    if (productName.trim().length === 0) {
      return;
    }

    try {
      const newProduct = {
        id: uuid(),
        name: productName,
        created_at: new Date().toISOString(),
      };
      await powerSync.execute(
        'INSERT INTO products (id, name, created_at) VALUES (?, ?, ?)',
        [newProduct.id, newProduct.name, newProduct.created_at]
      );
      setProductName('');
    } catch (error) {
      console.error('Failed to add product', error);
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      await powerSync.execute('DELETE FROM products WHERE id = ?', [id]);
    } catch (error) {
      console.error('Failed to delete product', error);
    }
  };

  const renderItem = ({ item }: { item: Product }) => (
    <View style={styles.itemContainer}>
      <View>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemDate}>{item.created_at ? new Date(item.created_at).toLocaleDateString() : ''}</Text>
      </View>
      <Button title="Delete" onPress={() => deleteProduct(item.id)} color="red" />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter product name"
          value={productName}
          onChangeText={setProductName}
        />
        <Button title="Add Product" onPress={addProduct} />
      </View>
      <FlatList
        data={products}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  formContainer: {
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  listContainer: {
    padding: 20,
  },
  itemContainer: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 5,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemName: {
    fontSize: 18,
  },
  itemDate: {
    fontSize: 12,
    color: '#666',
  }
});

export default ProductsScreen; 