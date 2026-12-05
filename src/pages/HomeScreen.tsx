import {
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Todo from './components/Todo';
import AsyncStorage from '@react-native-async-storage/async-storage';

const HomeScreen = ({ navigation, route }) => {
  const [data, setData] = useState([]);

  const getAllData = async () => {
    try {
      console.log("data")
      const res = await AsyncStorage.getItem('allTask');
      const parsedData = res ? JSON.parse(res) : [];

      const validTasks = Array.isArray(parsedData)
        ? parsedData.filter(item => item && item.id != null)
        : [];

      setData(validTasks);

      if (validTasks.length !== parsedData.length) {
        await AsyncStorage.setItem('allTask', JSON.stringify(validTasks));
      }
    } catch (error) {
      console.log('Error loading tasks:', error);
      setData([]);
    }
  };

  const EditHandler = id => {
    const selectedTask = data.find(task => task.id === id);
    if (!selectedTask) {
      return;
    }
    navigation.navigate('AddTask', {
      task: selectedTask,
    });
  };

  const DeleteHandler = async id => {
    const filteredTask = data?.filter(function (task) {
      return task.id !== id;
    });
    await AsyncStorage.setItem('allTask', JSON.stringify(filteredTask));
    setData(filteredTask);
  };

  const ReadHandler = async id => {
    console.log('Read', id);
    const readData = data.map(function (task) {
      if (task.id === id) {
        console.log('Hello');
        return { ...task, read: true };
      }
      return task;
    });

    await AsyncStorage.setItem('allTask', JSON.stringify(readData));
    setData(readData);
  };

  useEffect(() => {
    getAllData()
    if (route.params?.updated) {
      navigation.setParams({ updated: false })
    }
  }, [route.params?.updated])


  return (
    <View style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar barStyle="dark-content" />
        <View style={{ backgroundColor: '#9395D3', height: 70 }}>
          <Text
            style={{
              fontSize: 25,
              fontWeight: '500',
              color: 'white',
              padding: 15,
            }}
          >
            TODO APP
          </Text>
        </View>
        <View
          style={{
            flex: 1,
            padding: 20,
            display: 'flex',
            gap: 10,
            backgroundColor: '#D6D7EF',
          }}
        >
          <FlatList data={data} keyExtractor={(item) => item.id} renderItem={({ item }) => (
            < Todo
              data={item}
              editTask={EditHandler}
              deleteTask={DeleteHandler}
              readTask={ReadHandler}
            />
          )}
            ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
            ListEmptyComponent={() => <Text style={{ textAlign: 'center' }}>No Data</Text>}
            showsVerticalScrollIndicator={false}
          />
        </View>
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            navigation.navigate('AddTask');
          }}
        >
          <Text style={styles.buttonText}>ADD TASK</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#9395D3',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
