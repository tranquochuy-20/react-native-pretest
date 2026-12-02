
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Alert
} from 'react-native';

export default function App() {
  const [noiDung, setNoiDung] = useState('');
  const [ketQua, setKetQua] = useState('Chưa lưu nội dung');

  const luu = () => {
    const noiDungMoi = noiDung.trim();

    if (noiDungMoi === '') {
      Alert.alert('Thông báo', 'Vui lòng nhập nội dung');
      return;
    }

    setKetQua('Nội dung đã lưu: ' + noiDungMoi);
  };

  const xoa = () => {
    setNoiDung('');
    setKetQua('Chưa lưu nội dung');
  };

  return (
    <View style={{ padding: 20, marginTop: 50 }}>

      <Text style={{ fontSize: 24, marginBottom: 20 }}>
        Ghi nhớ nhanh
      </Text>

      <Text>Nhập nội dung:</Text>

      <TextInput
        value={noiDung}
        onChangeText={setNoiDung}
        placeholder="Nhập nội dung..."
        multiline
        style={{
          borderWidth: 1,
          padding: 10,
          height: 100,
          marginTop: 10,
          marginBottom: 15
        }}
      />

      <Button title="Lưu" onPress={luu} />

      <View style={{ height: 10 }} />

      <Button title="Xóa" onPress={xoa} />

      <Text style={{ marginTop: 20, fontSize: 16 }}>
        {ketQua}
      </Text>

    </View>
  );
}
