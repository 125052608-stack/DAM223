import React, { useState } from 'react';
// se importa alert par amostrar ventanas emergentes
import { SafeAreaView,View,Text, TextInput, Pressable, StyleSheet,Alert} from 'react-native';
// use Router para navegar por las pantallas (router.back())
import { useLocalSearchParams, useRouter } from 'expo-router';
// funcion de actualizar desde services
import { actualizarUsuario } from '../services/usuariosService';


export default function ActualizarUsuarioScreen() {
  const router = useRouter();
  /* usos de estado */
  const params = useLocalSearchParams(); 
  // ? para convertir en texto a un numero o un parametro vacío
  const [nombre,setNombre]= useState(params.nombre ? String(params.nombre): '');
  const [edad,setEdad]= useState(params.edad ? String(params.edad) : '');
  /* Funcion para poder usar la screen sin datos */
  const screenActualizarUsuario= async ()=>{
    try {
      await actualizarUsuario(Number(params.id), { nombre, edad });
      Alert.alert('Éxito', 'Usuario actualizado correctamente', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.titulo}>
        Actualizar Usuario
      </Text>

      <View style={styles.card}>

        <Text style={styles.label}>
          Nombre
        </Text>
        
        <TextInput  /* input donde se hace el uso de estado */
          style={styles.input}
          value={nombre}
          onChangeText={setNombre}
          placeholder="Nombre"
        />

        <Text style={styles.label}>
          Edad
        </Text>

        <TextInput
          style={styles.input}
          value={edad}
          onChangeText={setEdad}
          placeholder="Edad"
          keyboardType="numeric"
        />

        <Pressable
          style={styles.boton}
          onPress={screenActualizarUsuario}
        >
          <Text style={styles.textoBoton}>
            Guardar cambios
          </Text>
        </Pressable>

      </View>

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
    marginBottom: 25,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 25,
    elevation: 5,
  },

  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
  },

  boton: {
    backgroundColor: '#FACC15',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },

  textoBoton: {
    color: '#1F2937',
    fontSize: 16,
    fontWeight: 'bold',
  },

});