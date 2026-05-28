import { Feather } from "@expo/vector-icons";
import React, { memo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../../constants/theme";

interface AuthFormHeaderProps {
    title: string;
    subtitle: string;
}

const AuthFormHeader = memo(function AuthFormHeader({ title, subtitle }: AuthFormHeaderProps) {
    return (
        <View style={s.header}>
            <View style={s.logoWrap}>
                <View style={s.logoBox}>
                    <Feather name="moon" size={24} color={COLORS.orange} />
                </View>
                <Text style={s.brand}>SUEÑOS DORADOS</Text>
                <Text style={s.title}>{title}</Text>
                <Text style={s.subtitle}>{subtitle}</Text>
            </View>
        </View>
    );
});

export default AuthFormHeader;

const s = StyleSheet.create({
    header: {
        backgroundColor: COLORS.orange,
        paddingTop: 28,
        paddingBottom: 24,
        paddingHorizontal: 20,
        borderBottomRightRadius: 28,
        borderBottomLeftRadius: 28,
    },
    logoWrap: { alignItems: "center" },
    logoBox: {
        width: 52,
        height: 52,
        borderRadius: 16,
        backgroundColor: COLORS.amber,
        borderWidth: 1.5,
        borderColor: "rgba(255,255,255,0.4)",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 10,
    },
    brand: {
        color: "rgba(255,255,255,0.85)",
        fontSize: 10,
        letterSpacing: 3,
        fontWeight: "700",
    },
    title: {
        color: "#ffffff",
        fontSize: 22,
        fontWeight: "800",
        marginTop: 6,
    },
    subtitle: {
        color: "rgba(255,255,255,0.8)",
        fontSize: 13,
        marginTop: 3,
    },
});
