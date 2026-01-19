import { StyleSheet, Text, View, Image } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>CancerColony AI</Text>
      
      {/* ชื่อโปรเจกต์จากเอกสารหน้า 1 */}
      <Text style={styles.projectTitle}>
        ระบบปัญญาประดิษฐ์สำหรับวัดขนาดและนับจำนวนกลุ่มเซลล์มะเร็ง 
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardText}>
          เป้าหมาย: เพื่อเพิ่มความแม่นยำในการวัดระยะความยาวสูงสุด (Maximum Length) 
          และนับจำนวนกลุ่มเซลล์มะเร็งอัตโนมัติ [cite: 58, 59]
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E6F4FE', // สีฟ้าสะอาดตาตามเกณฑ์ปรับแต่ง UI
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#003366',
  },
  projectTitle: {
    fontSize: 16,
    textAlign: 'center',
    marginVertical: 20,
    color: '#334E68',
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  cardText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#444',
  }
});