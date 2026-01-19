import { Stack } from 'expo-router';
import 'react-native-reanimated';

export default function RootLayout() {
  return (
    <Stack>
      {/* บอกว่าให้โหลดกลุ่ม (tabs) เป็นหน้าแรก และซ่อนหัวข้อข้างบนทิ้งซะ */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      
      {/* ถ้าเผลอมีหน้าอื่นๆ หลงเหลือ ก็ซ่อนหัวข้อด้วย */}
      <Stack.Screen name="+not-found" />
    </Stack>
  );
}