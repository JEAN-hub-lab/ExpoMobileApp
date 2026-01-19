import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image, Alert, TextInput, ScrollView, KeyboardAvoidingView, Platform, FlatList } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

// สร้างชนิดข้อมูลสำหรับเก็บค่าแต่ละแถว (1 แถว = 1 รูป + 1 ความเข้มข้น)
interface TestItem {
  id: string;
  concentration: string;
  imageUri: string | null;
}

export default function AnalysisScreen() {
  const [drugName, setDrugName] = useState('');
  const [cellLine, setCellLine] = useState('');
  
  // เก็บรายการรูปภาพทั้งหมดไว้ใน Array นี้
  const [testItems, setTestItems] = useState<TestItem[]>([
    { id: '1', concentration: '0', imageUri: null }, // เริ่มต้นมี Control (0 uM) ให้ก่อน
  ]);

  // ฟังก์ชันเพิ่มแถวใหม่ (Add Row)
  const addRow = () => {
    const newId = (testItems.length + 1).toString();
    setTestItems([...testItems, { id: newId, concentration: '', imageUri: null }]);
  };

  // ฟังก์ชันเลือกรูปให้แถวนั้นๆ
  const pickImageForRow = async (id: string) => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      // อัปเดต create รูปภาพลงในแถวที่เลือก
      const updatedItems = testItems.map(item => 
        item.id === id ? { ...item, imageUri: result.assets[0].uri } : item
      );
      setTestItems(updatedItems);
    }
  };

  // ฟังก์ชันเปลี่ยนเลขความเข้มข้น
  const changeConcentration = (id: string, text: string) => {
    const updatedItems = testItems.map(item => 
      item.id === id ? { ...item, concentration: text } : item
    );
    setTestItems(updatedItems);
  };

  // ฟังก์ชันลบแถว
  const deleteRow = (id: string) => {
    if (testItems.length === 1) return; // ห้ามลบจนหมด
    setTestItems(testItems.filter(item => item.id !== id));
  };

  const startAnalysis = () => {
    // 1. เช็กชื่อยา/เซลล์
    if (!drugName || !cellLine) {
      Alert.alert("ข้อมูลไม่ครบ", "กรุณาระบุชื่อยาและชื่อเซลล์");
      return;
    }
    
    // 2. เช็กว่าทุกแถวมีรูปและเลขความเข้มข้นครบไหม
    const isIncomplete = testItems.some(item => !item.imageUri || item.concentration === '');
    if (isIncomplete) {
      Alert.alert("รูปภาพไม่ครบ", "กรุณาใส่อัปโหลดรูปและระบุความเข้มข้นให้ครบทุกแถว");
      return;
    }

    // 3. เตรียมข้อมูลส่งไปหน้ากราฟ (ดึงเฉพาะเลขความเข้มข้นไป)
    const consList = testItems.map(item => item.concentration).join(',');

    router.push({
      pathname: "/results",
      params: { 
        drug: drugName, 
        cell: cellLine,
        cons: consList
      }
    });
  };

  // ตัวแสดงผลแต่ละแถว
  const renderItem = ({ item, index }: { item: TestItem, index: number }) => (
    <View style={styles.rowItem}>
      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>{index === 0 ? 'Control (uM)' : 'Dose (uM)'}</Text>
        <TextInput 
          style={styles.consInput} 
          placeholder="0"
          keyboardType="numeric"
          value={item.concentration}
          onChangeText={(text) => changeConcentration(item.id, text)}
        />
      </View>

      <TouchableOpacity style={styles.imageBtn} onPress={() => pickImageForRow(item.id)}>
        {item.imageUri ? (
          <Image source={{ uri: item.imageUri }} style={styles.thumbImage} />
        ) : (
          <View style={styles.uploadPlaceholder}>
            <Ionicons name="image-outline" size={24} color="#aaa" />
            <Text style={styles.uploadText}>เลือกรูป</Text>
          </View>
        )}
      </TouchableOpacity>

      {index !== 0 && (
        <TouchableOpacity onPress={() => deleteRow(item.id)} style={styles.deleteBtn}>
           <Ionicons name="trash-outline" size={20} color="#ff4444" />
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{flex: 1}}>
      <View style={styles.container}>
        <Text style={styles.header}>Experimental Setup</Text>

        {/* ส่วนกรอกข้อมูลหลัก */}
        <View style={styles.mainForm}>
           <TextInput 
              style={styles.mainInput} 
              placeholder="Cell Line (e.g., A549)" 
              value={cellLine} onChangeText={setCellLine}
           />
           <TextInput 
              style={styles.mainInput} 
              placeholder="Drug Name (e.g., Isalpinin)" 
              value={drugName} onChangeText={setDrugName}
           />
        </View>

        <View style={styles.listHeader}>
          <Text style={styles.sectionTitle}>Image Dataset ({testItems.length} items)</Text>
          <TouchableOpacity onPress={addRow} style={styles.addBtn}>
            <Ionicons name="add-circle" size={20} color="#fff" />
            <Text style={styles.addBtnText}>เพิ่มความเข้มข้น</Text>
          </TouchableOpacity>
        </View>

        {/* รายการอัปโหลดรูป */}
        <FlatList
          data={testItems}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          style={styles.list}
          contentContainerStyle={{ paddingBottom: 100 }}
        />

        {/* ปุ่มวิเคราะห์ (ลอยอยู่ด้านล่าง) */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.analyzeButton} onPress={startAnalysis}>
            <Ionicons name="analytics" size={24} color="#fff" />
            <Text style={styles.buttonText}> Process All Images ({testItems.length})</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E6F4FE', paddingTop: 50 },
  header: { fontSize: 22, fontWeight: 'bold', color: '#003366', textAlign: 'center', marginBottom: 15 },
  mainForm: { paddingHorizontal: 20, marginBottom: 10 },
  mainInput: { backgroundColor: '#fff', padding: 12, borderRadius: 8, marginBottom: 10, borderWidth: 1, borderColor: '#ddd' },
  listHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 10 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#555' },
  addBtn: { flexDirection: 'row', backgroundColor: '#28a745', padding: 8, borderRadius: 20, alignItems: 'center' },
  addBtnText: { color: '#fff', fontSize: 12, marginLeft: 5, fontWeight: 'bold' },
  list: { paddingHorizontal: 20 },
  rowItem: { flexDirection: 'row', backgroundColor: '#fff', padding: 10, borderRadius: 12, marginBottom: 10, alignItems: 'center', elevation: 2 },
  inputGroup: { width: 80, marginRight: 10 },
  inputLabel: { fontSize: 10, color: '#888', marginBottom: 2 },
  consInput: { borderWidth: 1, borderColor: '#ddd', borderRadius: 5, padding: 5, textAlign: 'center', fontWeight: 'bold' },
  imageBtn: { flex: 1, height: 60, borderRadius: 8, overflow: 'hidden', backgroundColor: '#f8f9fa', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#eee', borderStyle: 'dashed' },
  thumbImage: { width: '100%', height: '100%' },
  uploadPlaceholder: { alignItems: 'center' },
  uploadText: { fontSize: 10, color: '#aaa' },
  deleteBtn: { padding: 10, marginLeft: 5 },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, backgroundColor: 'rgba(230, 244, 254, 0.9)' },
  analyzeButton: { backgroundColor: '#003366', flexDirection: 'row', paddingVertical: 15, borderRadius: 30, justifyContent: 'center', alignItems: 'center', shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 4.65, elevation: 8 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginLeft: 10 },
});