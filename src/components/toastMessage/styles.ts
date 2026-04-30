import { StyleSheet } from "react-native";

// Themes
import { COLORS, FONTS } from "../../themes";

export const styles = StyleSheet.create({
  successContainer: {
    width: '85%',
    padding: 15,
    borderRadius: 10,
    backgroundColor: COLORS.green_8,
    borderWidth: 1,
    borderColor: COLORS.green_9,
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconContainer: {
    flex: 0.2,
  },
  textContainer: {
    flex: 1,
    gap: 5,
  },
  closeIconContainer: {
    flex: 0.2,
    alignItems: 'flex-end',
  },
  successText: {
    ...FONTS.txtStyleFuturaSemiBold(16, COLORS.black_4),
  },
  descriptionText: {
    ...FONTS.txtStyleFuturaMedium(14, COLORS.gray_11),
  },
  toast: {
    borderLeftWidth: 5,
    borderRadius: 10,
    padding: 10,
    marginHorizontal: 20,
  },
  error: {
    borderLeftColor: 'red',
    backgroundColor: '#FFBABA',
  },
  warning: {
    borderLeftColor: 'orange',
    backgroundColor: '#FEEFB3',
  },
  text: {
    fontSize: 16,
    color: '#333',
  },
});