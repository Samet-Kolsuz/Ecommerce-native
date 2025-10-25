import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Header from '../../components/header'
import AppStyles from '../../ui/appStyles'
import Banner from '../../components/card/banner'
import Products from '../../components/product'

const HomeScreen = () => {
  return (
    <View style={AppStyles.container}>
      <Header/>

      {/* Diğer bileşenler buraya gelecek */}
      <Banner/>

      <Products/>
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({})