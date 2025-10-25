import { StyleSheet } from "react-native";
import AppColors from "./appColors";
import { screenWidth,screenHeight } from "./dimensions";

const AppStyles = StyleSheet.create({
    //global styles
    container:{
        flex: 1,
        backgroundColor:AppColors.white,
    },
    wrapper:{
        paddingHorizontal: 16,
        paddingVertical: 8,
    },
    row:{
        flexDirection: "row",
        alignItems: "center",
    },
    rowBetween:{
        justifyContent: "space-between",
    },
    rowAround:{
        justifyContent: "space-around",
    },
    title:{
        fontSize:20,
        fontWeight: "700",
        color: AppColors.textPrimary,
    },
    subtitle:{
        fontSize:16,
        color: AppColors.textSecondary,
        marginTop:4,
    },

    //header styles
    avatar:{
        width:48,
        height:48,
        borderRadius: 24,
        marginRight: 13,
    },
    icon:{
        position: "relative",

    },
    badge:{
        position: "absolute",
        top: -5,
        right: -5,
        backgroundColor: AppColors.notificationDot,
        width:15,
        height:15,
        borderRadius: 10,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
    },
    badgeText:{
        color: AppColors.white,
        fontSize: 12,
        fontWeight: 500,
    },
    //banner styles
    bannerCard:{
        backgroundColor: AppColors.lightGray,
        borderRadius: 12,
        paddingHorizontal: 16,
        height: 140,
        marginHorizontal: 10,
        width: screenWidth - 20,
        marginVertical: 15,
    },
    bannerImage:{
        width:90,
        height:90,
        borderRadius: 25,
        resizeMode: "contain",
        marginLeft: 12,
    },
    bannerTextContainer:{
        flex: 1,
        justifyContent: "center",
    },
    bannerTitle:{
        fontSize: 16,
        color: AppColors.textPrimary,
        fontWeight: "700",
    },
    bannerSubtitle:{
        fontSize: 13,
        fontWeight: "400",
        color: AppColors.textSecondary,
         marginTop: 4,
    }

})

export default AppStyles;