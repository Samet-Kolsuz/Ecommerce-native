import { FlatList, Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import AppStyles from '../../../ui/appStyles'
import { banners } from '../../../constants'

const Banner = () => {
    // herbir banner elemani icin render edilecek component
    const renderItem = ({item})=>(
        <View style={[AppStyles.bannerCard,AppStyles.row]}>
            <View style={AppStyles.bannerTextContainer}>
                <Text style={AppStyles.bannerTitle}>{item.title}</Text>
                <Text style={AppStyles.bannerSubtitle}>{item.subtitle}</Text>
            </View>
            <Image style={AppStyles.bannerImage} source={{uri: item.image}} />
        </View>
    )
  return (
  <FlatList
    data={banners}
    renderItem={renderItem}
    keyExtractor={(item) => item.id}
    horizontal
    showsHorizontalScrollIndicator={false}
    indicatorStyle="white"
    pagingEnabled={false}
    decelerationRate="fast"
/>
)}

export default Banner

const styles = StyleSheet.create({})