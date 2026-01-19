import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#003366', // สีเมื่อกดเลือก (น้ำเงินเข้ม)
        tabBarInactiveTintColor: '#888',  // สีเมื่อไม่ได้เลือก (เทา)
        headerShown: false,               // ซ่อนหัวข้อด้านบน
        tabBarStyle: Platform.select({
          ios: { position: 'absolute' },
          default: {},
        }),
      }}>
      
      {/* 1. หน้าแรก (Home) */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'หน้าหลัก',
          tabBarIcon: ({ color }) => <Ionicons name="home" size={26} color={color} />,
        }}
      />

      {/* 2. หน้าอัปโหลด - แก้ตรง name ให้ตรงกับชื่อไฟล์ upload.tsx */}
      <Tabs.Screen
        name="upload" 
        options={{
          title: 'อัปโหลด',
          tabBarIcon: ({ color }) => <Ionicons name="cloud-upload" size={30} color={color} />,
        }}
      />

      {/* 3. หน้าผลลัพธ์ (Results) */}
      <Tabs.Screen
        name="results"
        options={{
          title: 'รายงานผล',
          tabBarIcon: ({ color }) => <Ionicons name="stats-chart" size={26} color={color} />,
        }}
      />

      {/* ซ่อนหน้า explore */}
      <Tabs.Screen
        name="explore"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}