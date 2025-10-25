import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import AppStyles from '../../ui/appStyles'

const Products = () => {
  return (
    <View>
      <View style={[AppStyles.row,AppStyles.rowBetween,AppStyles.productsTop]}>
        <Text style={AppStyles.productsTitle}>Products</Text>
        <TouchableOpacity style={AppStyles.button}>
            <Text>See All</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default Products

const styles = StyleSheet.create({})