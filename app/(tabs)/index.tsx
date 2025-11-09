import { Image } from 'expo-image';
import {Alert, Pressable, StyleSheet, Text, View} from 'react-native';
import Svg, { Path } from "react-native-svg";

const PlaceholderImage = require('@/assets/images/image.png');

const ArrowIcon = () => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <Path
            d="M21 4H14M10 4H3M21 12H12M8 12H3M21 20H16M12 20H3M14 2V6M8 10V14M16 18V22"
            stroke="black"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

export default function Index() {
    const handleMenuPress = () => {
        console.log('Button pressed!');
        // Здесь можно открыть модальное окно, навигацию или выполнить другое действие
        Alert.alert('Меню', 'Дополнительное меню открыто!');
        // Или например: navigation.navigate('MenuScreen');
    };

    return (
        <View style={styles.container}>
            <View style={styles.imageContainer}>
                <Image source={PlaceholderImage} style={styles.image} />
            </View>
            <View style={styles.rowContainer}>
                <Text style={styles.text}>Exclusive Offer</Text>
                <Pressable
                    onPress={handleMenuPress}
                    style={({ pressed }) => [
                        styles.iconButton,
                        pressed && styles.iconButtonPressed
                    ]}
                >
                    <ArrowIcon />
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 0, // Без отступа сверху
    },
    imageContainer: {
        width: '100%',
        alignItems: 'center',
    },
    image: {
        width: '100%', // Занимает всю ширину с учетом отступов
        height: 187,

    },
    rowContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        paddingHorizontal: 16,
        paddingVertical: 20,
        marginTop: 10, // Отступ между изображением и текстом
    },
    text: {
        color: "black",
        fontSize: 16,
        fontWeight: 'bold',
    },
    iconButton: {
        padding: 8, // Увеличиваем область нажатия
        borderRadius: 8, // Скругляем углы
    },
    iconButtonPressed: {
        backgroundColor: '#f0f0f0', // Эффект при нажатии
        opacity: 0.7,
    },
});