import React, { memo, useState } from "react";
import { ScrollView, View } from "react-native";
import Categorias from "../../../components/index/Categorias";
import Featured from "../../../components/index/Featured";
import Hero from "../../../components/index/Hero";
import PromoBanner from "../../../components/index/PromoBanner";
import Recent from "../../../components/index/Recent";
import Stats from "../../../components/index/Stats";
import { COLORS } from "../../../constants/theme";

const CAT_MAP: Record<string, string> = {
    "1": "Todo",
    "2": "Edredones",
    "3": "Cobijas",
    "4": "Almohadas",
    "5": "Accesorios",
};

const HomeScreen = memo(function HomeScreen() {
    const [activeCat, setActiveCat] = useState("1");
    const categoryName = CAT_MAP[activeCat] ?? "Todo";

    return (
        <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 100 }}
            >
                <Hero />
                <Stats />
                <Categorias active={activeCat} onSelect={setActiveCat} />
                <Featured categoryFilter={categoryName} />
                <PromoBanner />
                <Recent categoryFilter={categoryName} />
            </ScrollView>
        </View>
    );
});

export default HomeScreen;
