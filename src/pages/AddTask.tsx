import {
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@react-native-vector-icons/ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AddTask = ({ navigation, route }) => {
  const task = route.params?.task;
  console.log('Task', task);
  const [name, setName] = useState({
    id: '',
    title: '',
    description: '',
    read: false,
  });

  const submitHandler = async () => {
    try {
      const storedTask = await AsyncStorage.getItem('allTask');
      const allTask = storedTask ? JSON.parse(storedTask) : [];
      const newTask = {
        ...name,
        id: `${Date.now()}`,
      };
      allTask.push(newTask);
      await AsyncStorage.setItem('allTask', JSON.stringify(allTask));

      setName({
        id: '',
        title: '',
        description: '',
        read: false,
      });

      navigation.navigate('Home', {
        updated: true
      })
    } catch (error) {
      console.log('err', error);
    }
  };

  const editSubmitHandler = async () => {
    try {
      const storedTask = await AsyncStorage.getItem('allTask');
      const allTask = storedTask ? JSON.parse(storedTask) : [];

      const filterTask = allTask.filter(function (elem) {
        return task.id !== elem.id;
      });

      const newTask = {
        ...name,
        id: `${Date.now()}`,
      };
      filterTask.push(newTask);
      await AsyncStorage.setItem('allTask', JSON.stringify(filterTask));

      setName({
        id: '',
        title: '',
        description: '',
        read: false,
      });

      navigation.navigate('Home', {
        updated: true
      });
    } catch (error) {
      console.log('err', error);
    }
  };

  useEffect(() => {
    if (task) {
      setName({
        id: task.id,
        title: task.title,
        description: task.description,
        read: task.read,
      });
    }
  }, [task]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          padding: 20,
          gap: 20,
          height: 80,
          backgroundColor: '#9395D3',
        }}
      >
        <TouchableOpacity
          onPress={() => {
            navigation.goBack();
          }}
        >
          <Ionicons name="arrow-back-outline" size={24} color="white" />
        </TouchableOpacity>
        {task ? (
          <Text style={{ fontSize: 24, fontWeight: '600', color: 'white' }}>
            Update Task
          </Text>
        ) : (
          <Text style={{ fontSize: 24, fontWeight: '600', color: 'white' }}>
            Add Task
          </Text>
        )}
      </View>
      <View style={{ flex: 1, padding: 20, display: 'flex', gap: 10 }}>
        <TextInput
          onChangeText={text => setName(prev => ({ ...prev, title: text }))}
          value={name.title}
          placeholder="Enter Title"
          style={{
            fontSize: 20,
            borderBottomWidth: 2,
            borderBottomColor: 'grey',
          }}
        ></TextInput>
        <TextInput
          onChangeText={text =>
            setName(prev => ({ ...prev, description: text }))
          }
          value={name.description}
          placeholder="Enter Description"
          style={{
            fontSize: 20,
            borderBottomWidth: 2,
            borderBottomColor: 'grey',
          }}
        ></TextInput>
        {task ? (
          <TouchableOpacity
            style={{
              backgroundColor: '#9395D3',
              padding: 15,
              borderRadius: 10,
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onPress={() => {
              editSubmitHandler();
            }}
          >
            <Text
              style={{
                color: 'white',
                fontSize: 16,
                fontWeight: '600',
              }}
            >
              UPDATE TASK
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={{
              backgroundColor: '#9395D3',
              padding: 15,
              borderRadius: 10,
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onPress={() => {
              submitHandler();
            }}
          >
            <Text
              style={{
                color: 'white',
                fontSize: 16,
                fontWeight: '600',
              }}
            >
              ADD TASK
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
};

export default AddTask;
