import React, { useCallback, useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Cartao, Chip, Botao, Vazio, t } from '../components/ui';
import { atividadeRepo, disciplinaRepo } from '../repositories';
import { Atividade } from '../models/Atividade';
import { formatar, textoPrazo } from '../utils/datas';
import { cores } from '../theme';

type Filtro = 'pendentes' | 'concluidas';

export default function AtividadesScreen({ navigation }: any) {
  const [filtro, setFiltro] = useState<Filtro>('pendentes');
  const [lista, setLista] = useState<Atividade[]>([]);

  const carregar = useCallback(() => {
    setLista(filtro === 'pendentes' ? atividadeRepo.listarPendentes() : atividadeRepo.listarConcluidas());
  }, [filtro]);
  useFocusEffect(carregar);

  const alternar = (id: string) => {
    atividadeRepo.alternarConclusao(id);
    carregar();
  };

  return (
    <View style={{ flex: 1, backgroundColor: cores.papel }}>
      <View style={{ flexDirection: 'row', gap: 8, padding: 16, paddingBottom: 0 }}>
        <Chip texto="Pendentes" ativo={filtro === 'pendentes'} onPress={() => setFiltro('pendentes')} />
        <Chip texto="Concluídas" ativo={filtro === 'concluidas'} onPress={() => setFiltro('concluidas')} />
      </View>
      <FlatList
        contentContainerStyle={{ padding: 16, gap: 12 }}
        data={lista}
        keyExtractor={(a) => a.id}
        ListEmptyComponent={<Vazio texto={filtro === 'pendentes' ? 'Nenhuma atividade pendente.' : 'Nenhuma atividade concluída ainda.'} />}
        renderItem={({ item }) => (
          <Cartao borda={disciplinaRepo.buscarPorId(item.disciplinaId)?.cor}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Pressable onPress={() => alternar(item.id)} hitSlop={10}>
                <Ionicons name={item.concluida ? 'checkmark-circle' : 'ellipse-outline'} size={28} color={item.concluida ? cores.concluida : cores.suave} />
              </Pressable>
              <View style={{ flex: 1 }}>
                <Text style={[t.titulo, item.concluida ? { textDecorationLine: 'line-through', color: cores.suave } : null]}>{item.titulo}</Text>
                <Text style={t.sub}>{disciplinaRepo.buscarPorId(item.disciplinaId)?.nome}</Text>
                <Text style={t.sub}>{formatar(item.dataEntrega)}{item.concluida ? '' : ` – ${textoPrazo(item.dataEntrega)}`}</Text>
              </View>
            </View>
          </Cartao>
        )}
      />
      <View style={{ padding: 16 }}>
        <Botao titulo="Nova atividade" onPress={() => navigation.navigate('CadastroAtividade')} />
      </View>
    </View>
  );
}
