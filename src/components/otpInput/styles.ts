import { StyleSheet } from "react-native"
import { COLORS, FONTS } from "../../themes"


export const styles = StyleSheet.create({
    otpContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 10,
    },
    inputBox: {
        width: "13%",
        height: 44,
        borderWidth: 1,
        borderColor: COLORS.gray_25,
        borderRadius: 8,
        marginHorizontal: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    hiddenInput: {
        position: 'absolute',
        opacity: 0,
        height: "100%",
        width: "100%",
        top: 0,
        left: 0,
        zIndex: -1,
    },
    error: {
        borderColor: COLORS.red_19,
    },
    errorText: {
        ...FONTS.txtStyleFuturaMedium(10, COLORS.red_1),
        textAlign: 'center',
        marginBottom: 20
    },
    errorContainer: {
        height: 50,
    }
})