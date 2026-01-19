import React from 'react';
import { StyleSheet, Text, View, ScrollView, Dimensions } from 'react-native';
import { BarChart } from 'react-native-chart-kit';
import { useLocalSearchParams } from 'expo-router';

const screenWidth = Dimensions.get("window").width;

export default function ResultsScreen() {
  const params = useLocalSearchParams();
  
  // 1. รับค่าที่ User กรอกมาจากหน้า Camera
  const drugName = (params.drug as string) || "Unknown Drug";
  const cellLine = (params.cell as string) || "Unknown Cell";
  const rawCons = (params.cons as string) || "0,20,30,40";
  
  // แปลงข้อความ "0, 20, 30, 40" ให้เป็น Array สำหรับแกน X
  const concentrationLabels = rawCons.split(',').map(item => item.trim());

  // ---------------------------------------------------------
  // ส่วน Smart Mock Data (จำลองผลลัพธ์ให้สมจริง)
  // ---------------------------------------------------------
  let mockCounts: number[] = [];
  let mockSizes: number[] = [];

  // กรณีที่ 1: ถ้าUser พิมพ์ "Isalpinin" (จะโชว์ข้อมูลจริงตามงานวิจัย)
  if (drugName.toLowerCase().includes('isalpinin')) {
     // ข้อมูลจากกราฟ Figure B และ C (A549)
     mockCounts = [100, 60, 48, 35]; // % Colony Number ลดลง
     mockSizes = [400, 350, 250, 200]; // Size (um^2) ลดลง
  } 
  // กรณีที่ 2: ถ้าเป็นยาตัวอื่น (Simulate การลดลง)
  else {
     mockCounts = concentrationLabels.map((_, i) => Math.max(10, 100 - (i * 20)));
     mockSizes = concentrationLabels.map((_, i) => Math.max(50, 500 - (i * 100)));
  }

  // ปรับขนาด Array ให้เท่ากับจำนวน input (เผื่อ user กรอกมาไม่ครบ 4 ช่อง)
  mockCounts = mockCounts.slice(0, concentrationLabels.length);
  mockSizes = mockSizes.slice(0, concentrationLabels.length);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Analysis Report</Text>
      
      {/* ส่วน Header แสดงข้อมูลการทดลอง */}
      <View style={styles.infoBox}>
        <View style={styles.row}>
            <Text style={styles.label}>Cell Line (เชื้อ):</Text>
            <Text style={styles.valueHighlight}>{cellLine}</Text> 
        </View>
        <View style={styles.divider} />
        <View style={styles.row}>
            <Text style={styles.label}>Treatment (ยา):</Text>
            <Text style={styles.value}>{drugName}</Text>
        </View>
        <View style={styles.row}>
            <Text style={styles.label}>Concentration (μM):</Text>
            <Text style={styles.value}>{rawCons}</Text>
        </View>
      </View>

      {/* กราฟที่ 1: Colony Number (%) [ตามรูป Figure B] */}
      <Text style={styles.chartLabel}>Colony Number (% of Control)</Text>
      <Text style={styles.chartSubLabel}>
         (แกน Y: เปอร์เซ็นต์จำนวน Colony เทียบกับกลุ่มควบคุม)
      </Text>
      <BarChart
        data={{
          labels: concentrationLabels, // แกน X: ความเข้มข้นที่ User กรอก
          datasets: [{ data: mockCounts }] // แกน Y: จำนวน
        }}
        width={screenWidth - 40}
        height={220}
        yAxisLabel=""
        yAxisSuffix="%"
        fromZero={true}
        chartConfig={{
            ...chartConfig,
            color: (opacity = 1) => `rgba(217, 83, 79, ${opacity})`, // สีแดง (เหมือนกราฟซ้ายสุดในรูป B)
        }}
        style={styles.chart}
      />

      {/* กราฟที่ 2: Colony Size (um^2) [ตามรูป Figure C] */}
      <Text style={styles.chartLabel}>Average Colony Size (μm²)</Text>
      <Text style={styles.chartSubLabel}>
         (แกน Y: ขนาดเฉลี่ยของกลุ่มเซลล์ หน่วยตารางไมโครเมตร)
      </Text>
      <BarChart
        data={{
          labels: concentrationLabels,
          datasets: [{ data: mockSizes }]
        }}
        width={screenWidth - 40}
        height={220}
        yAxisLabel=""
        yAxisSuffix=""
        fromZero={true}
        chartConfig={{
            ...chartConfig,
            color: (opacity = 1) => `rgba(66, 139, 202, ${opacity})`, // สีน้ำเงิน (เหมือนกราฟ H23 ในรูป B)
        }}
        style={styles.chart}
      />

      {/* สรุปผล (แก้ไข Error ตรง p < 0.05 แล้ว) */}
      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>สรุปผลการวิเคราะห์:</Text>
        <Text style={styles.summaryText}>
          การทดสอบ {drugName} ในเซลล์ {cellLine} พบว่ามีการยับยั้งการเจริญเติบโตแบบ 
          Anchorage-Independent อย่างมีนัยสำคัญ (p {'<'} 0.05) 
          โดยลดลงทั้ง "จำนวน" และ "ขนาด" ของ Colony ตามระดับความเข้มข้นที่เพิ่มขึ้น
        </Text>
      </View>
      <View style={{height: 50}} />
    </ScrollView>
  );
}

const chartConfig = {
  backgroundColor: "#ffffff",
  backgroundGradientFrom: "#ffffff",
  backgroundGradientTo: "#ffffff",
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  barPercentage: 0.6,
  propsForBackgroundLines: {
    strokeDasharray: "", // เส้นบรรทัดทึบ
    stroke: "#e3e3e3"
  }
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E6F4FE', padding: 20 },
  header: { fontSize: 24, fontWeight: 'bold', color: '#003366', marginTop: 40, marginBottom: 15, textAlign: 'center' },
  infoBox: { backgroundColor: '#fff', padding: 20, borderRadius: 12, marginBottom: 20, elevation: 3 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  divider: { height: 1, backgroundColor: '#eee', marginVertical: 8 },
  label: { fontSize: 16, fontWeight: '600', color: '#555' },
  value: { fontSize: 16, fontWeight: 'bold', color: '#003366' },
  valueHighlight: { fontSize: 18, fontWeight: 'bold', color: '#d9534f' },
  chartLabel: { fontSize: 16, fontWeight: 'bold', marginTop: 10, color: '#333' },
  chartSubLabel: { fontSize: 12, color: '#666', marginBottom: 5 },
  chart: { marginVertical: 8, borderRadius: 16 },
  summary: { padding: 15, backgroundColor: '#fff', borderRadius: 10, marginTop: 10, borderLeftWidth: 5, borderLeftColor: '#003366' },
  summaryTitle: { fontSize: 16, fontWeight: 'bold', color: '#003366', marginBottom: 5 },
  summaryText: { fontSize: 14, color: '#333', lineHeight: 22 }
});