import React, { useState, useCallback }from 'react';
import {SafeAreaView,View,Text,FlatList,StyleSheet,Pressable, Alert} from 'react-native';
import {router, useFocusEffect} from "expo-router";
import { listarUsuarios } from '../services/usuariosService';
export default function ConsultaUsuariosScreen() {

  // ESTADO DINAMICO, guardar los usuarios que vienen de SQLite
  const [usuarios, setUsuarios] = useState([]);

  // Función asíncrona para traer los datos desde el servicio
  const cargarUsuarios = async () => {
    try {
      const lista = await listarUsuarios();
      setUsuarios(lista);
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };
  // 3. Se ejecuta cada vez que entras o regresas a esta pantalla
  useFocusEffect(
    useCallback(() => {
      cargarUsuarios();
    }, [])
  );
  const renderTarjeta = ({ item }) => ( /* Se conecta screen de detalle desde consulta */
    <Pressable onPress={ ()=>router.push({pathname: "/detalle",
                        params:{id:item.id,nombre:item.nombre,edad:item.edad}
              }) }
    >
      
      <View style={styles.card}>

      <Text style={styles.nombre}>{item.nombre}</Text>

      <View style={styles.linea}></View>

      <Text style={styles.info}>
        Edad: {item.edad} años
      </Text>

    </View>
    </Pressable>
    
  );

  return (

    <SafeAreaView style={styles.container}>

      <Text style={styles.titulo}>
        Lista de Usuarios
      </Text>

      <FlatList
        data={usuarios}
        keyExtractor={(item) => item.id}
        renderItem={renderTarjeta}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />

    </SafeAreaView>
  );
  
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1F2937',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 18,
    marginBottom: 15,
    elevation: 4,

    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  nombre: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2563EB',
  },

  linea: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 10,
  },

  info: {
    fontSize: 16,
    color: '#4B5563',
  },

});