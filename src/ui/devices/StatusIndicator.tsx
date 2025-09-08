import { StyleSheet, Text, View } from "react-native";

interface BaseStatusIndicatorProps {
  label: string;
  activeColor?: {
    background: string;
    text: string;
  };
  inactiveColor?: {
    background: string;
    text: string;
  };
}

interface BooleanStatusIndicatorProps extends BaseStatusIndicatorProps {
  value: boolean;
  activeText?: string;
  inactiveText?: string;
  type: "boolean";
  notUsed?: boolean;
}

interface NumericStatusIndicatorProps extends BaseStatusIndicatorProps {
  value: number;
  unit?: string;
  type: "numeric";
  notUsed?: boolean;
}

type StatusIndicatorProps =
  | BooleanStatusIndicatorProps
  | NumericStatusIndicatorProps;

export const StatusIndicator = (props: StatusIndicatorProps) => {
  const {
    label,
    activeColor = {
      background: "#2e7d32",
      text: "#2e7d32",
    },
    inactiveColor = {
      background: "#FF2222",
      text: "#c62828",
    },
  } = props;

  const renderValue = () => {
    if (props.notUsed) {
      return (
        <View>
          <Text style={styles.statusText}>---</Text>
        </View>
      );
    }
    if (props.type === "boolean") {
      const { value, activeText = "Abierta", inactiveText = "Cerrada" } = props;
      return (
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <Text>{value ? activeText : inactiveText}</Text>
          <View
            style={[
              styles.statusContainer,
              {
                backgroundColor: value
                  ? activeColor.background
                  : inactiveColor.background,
              },
            ]}
          />
        </View>
      );
    } else {
      const { value, unit = "" } = props;
      return (
        <View>
          <Text>
            {value.toFixed(2)}
            {unit}
          </Text>
        </View>
      );
    }
  };

  return (
    <View style={styles.fieldContainer}>
      <Text style={styles.label}>{label}</Text>
      {renderValue()}
    </View>
  );
};

const styles = StyleSheet.create({
  fieldContainer: {
    marginBottom: 20,
    flexDirection: "column",
    gap: 8,
    width: "50%",
  },
  label: {
    fontSize: 16,
    color: "#666",
    fontWeight: "700",
  },
  statusContainer: {
    width: 16,
    height: 16,
    borderRadius: 16,
    borderColor: "#ccc",
    borderWidth: 1,
  },
  statusText: {
    fontWeight: "500",
  },
});
