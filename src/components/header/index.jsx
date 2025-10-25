import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import AppStyles from '../../ui/appStyles'
import { Bag2 } from 'iconsax-react-nativejs'
import AppColors from '../../ui/appColors'
import { useNavigation } from '@react-navigation/native'
import AppRoutes from '../../navigation/routes'
const Header = () => {
    const navigate = useNavigation()
  return (
    <View style={AppStyles.wrapper}>
        {/* profile */}
        <View style={[AppStyles.row, AppStyles.rowBetween]}>
            <View style={[AppStyles.profileContainer, AppStyles.row]}>
            {/* profile Image */}
            <Image style={AppStyles.avatar} source={{ uri: 'https://randomuser.me/api/portraits/men/80.jpg' }} />

            {/* profile info */}
            <View>
                <Text style={AppStyles.title}>Hi, Cano</Text>
                <Text style={AppStyles.subtitle}>Let's go Shopping</Text>
            </View>
            </View>

            {/* cart Icon */}
          <View style={AppStyles.row}>
              <TouchableOpacity onPress={() => navigate.navigate(AppRoutes.CART)} style={[AppStyles.icon,AppStyles.row]}>
                <Bag2 size="24" color={AppColors.textPrimary}/>
                <View style={AppStyles.badge}>
                    <Text style={AppStyles.badgeText}>2</Text>
                </View>
            </TouchableOpacity>
          </View>

        </View>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({})