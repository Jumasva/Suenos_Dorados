import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { memo, useCallback, useMemo } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import CartItem from "../../../components/cart/CartItem";
import CartSummary from "../../../components/cart/CartSummary";
import EmptyState from "../../../components/ui/EmptyState";
import { useToast } from "../../../components/ui/Toast";
import { COLORS, RADIUS } from "../../../constants/theme";
import { useCart } from "../../../context/CartContext";
import { useOrders } from "../../../context/OrdersContext";

const CartScreen = memo(function CartScreen() {
    const router = useRouter();
    const { items, updateQty, clearCart, total } = useCart();
    const { placeOrder } = useOrders();
    const { showToast } = useToast();

    const shipping = useMemo(() => (total >= 100000 ? 0 : 15000), [total]);
    const finalTotal = useMemo(() => total + shipping, [total, shipping]);

    const handleCheckout = useCallback(async () => {
        if (items.length === 0) return;
        await placeOrder(items, finalTotal);
        clearCart();
        showToast("¡Pedido realizado con éxito! 🎉");
        router.push("/(tabs)/profile");
    }, [items, finalTotal, placeOrder, clearCart, showToast, router]);

    const goToExplore = useCallback(() => router.push("/(tabs)/home/explore"), [router]);

    if (items.length === 0) {
        return (
            <View style={s.root}>
                <EmptyState
                    icon="shopping-cart"
                    title="Tu carrito está vacío"
                    subtitle="Agregá productos desde el catálogo para verlos acá"
                    actionLabel="Ir a comprar"
                    onAction={goToExplore}
                />
            </View>
        );
    }

    return (
        <View style={s.root}>
            <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
                <Text style={s.count}>
                    {items.length} producto{items.length !== 1 ? "s" : ""}
                </Text>

                {items.map((item) => (
                    <CartItem key={item.id} item={item} onUpdateQty={updateQty} />
                ))}

                <CartSummary subtotal={total} shipping={shipping} total={finalTotal} />
            </ScrollView>

            <View style={s.footer}>
                <TouchableOpacity
                    style={s.checkoutBtn}
                    onPress={handleCheckout}
                    activeOpacity={0.85}
                    accessibilityRole="button"
                    accessibilityLabel="Finalizar compra"
                >
                    <Text style={s.checkoutTxt}>Finalizar compra</Text>
                    <Feather name="arrow-right" size={16} color="#fff" />
                </TouchableOpacity>
            </View>
        </View>
    );
});

export default CartScreen;

const s = StyleSheet.create({
    root: { flex: 1, backgroundColor: COLORS.bg },
    scroll: { padding: 20, gap: 12, paddingBottom: 100 },
    count: { fontSize: 13, color: COLORS.muted, marginBottom: 4 },
    footer: {
        padding: 20,
        paddingBottom: 28,
        backgroundColor: COLORS.bg,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
    },
    checkoutBtn: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        backgroundColor: COLORS.orange,
        borderRadius: RADIUS.lg,
        height: 54,
        elevation: 6,
    },
    checkoutTxt: { color: "#fff", fontSize: 16, fontWeight: "800" },
});
