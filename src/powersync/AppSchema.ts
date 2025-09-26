import { column, Schema, Table } from '@powersync/react-native';

export const products = new Table({
  name: column.text,
  created_at: column.text
});

export const AppSchema = new Schema({
  products
});

export type Database = (typeof AppSchema)['types'];
export type Product = Database['products']; 