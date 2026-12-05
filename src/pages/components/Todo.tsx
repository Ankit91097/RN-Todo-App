import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import Ionicons from '@react-native-vector-icons/ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Todo = ({ data, editTask, deleteTask, readTask }) => {
  return (
    <View
      style={{
        height: 70,
        backgroundColor: 'white',
        borderRadius: 10,
        shadowColor: 'black',
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'row',
      }}
    >
      <View
        style={{
          width: '50%',
          height: '100%',
          padding: 10,
        }}
      >
        <Text style={{ color: '#9395D3' }}>{data.title}</Text>
        <Text>{data.description}</Text>
      </View>
      <View
        style={{
          width: '50%',
          height: '100%',
          padding: 10,
          display: 'flex',
          alignItems: 'center',
          flexDirection: 'row',
          justifyContent: 'space-evenly',
        }}
      >
        <TouchableOpacity onPress={() => editTask(data.id)}>
          <Ionicons name="create-outline" size={24} color="#9395D3" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => deleteTask(data.id)}>
          <Ionicons name="trash-outline" size={24} color="#9395D3" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => readTask(data.id)}>
          {data?.read ? (
            <Ionicons name="reader" size={24} color="#9395D3" />
          ) : (
            <Ionicons name="reader-outline" size={24} color="#9395D3" />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Todo;
