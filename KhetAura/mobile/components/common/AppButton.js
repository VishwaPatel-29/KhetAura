import {
  Pressable,
  Text,
  StyleSheet,
} from "react-native";

import COLORS from "../../constants/colors";

export default function AppButton({
  title,
  onPress,
  secondary = false,
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.button,
        secondary && styles.secondaryButton,
      ]}
    >
      <Text
        style={[
          styles.text,
          secondary && styles.secondaryText,
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.primary,
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },

  secondaryButton: {
    backgroundColor: "#DCFCE7",
  },

  text: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "700",
  },

  secondaryText: {
    color: COLORS.primary,
  },
});