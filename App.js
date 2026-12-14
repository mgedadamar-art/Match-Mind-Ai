import React, { useMemo, useState } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, ScrollView, StyleSheet, StatusBar } from 'react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';

const formations = ['4-3-3', '4-2-1-3', '4-4-2', '3-2-3-2'];
const initialPlayers = [
  { name: 'GK', x: 50, y: 91 }, { name: 'LB', x: 15, y: 73 },
  { name: 'CB', x: 38, y: 76 }, { name: 'CB', x: 62, y: 76 }, { name: 'RB', x: 85, y: 73 },
  { name: 'DMF', x: 50, y: 59 }, { name: 'CMF', x: 31, y: 48 }, { name: 'AMF', x: 69, y: 48 },
  { name: 'LWF', x: 19, y: 25 }, { name: 'CF', x: 50, y: 17 }, { name: 'RWF', x: 81, y: 25 }
];

export default function App() {
  const [tab, setTab] = useState('التشكيلة');
  const [formation, setFormation] = useState('4-3-3');
  const [players, setPlayers] = useState(initialPlayers);
  const [division, setDivision] = useState('Division 5');

  const updatePlayer = (index) => {
    const next = [...players];
    const roles = ['GK','LB','CB','CB','RB','DMF','CMF','AMF','LWF','CF','RWF'];
    next[index] = { ...next[index], name: roles[index] };
    setPlayers(next);
  };

  const sections = ['التشكيلة', 'مدرب AI', 'الديفيجن', 'الإنترنت', 'الأخبار'];
  const title = useMemo(() => tab === 'التشكيلة' ? 'بناء التشكيلة' : tab, [tab]);

  return (
    <SafeAreaView style={styles.safe}>
      <ExpoStatusBar style="light" />
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.header}>
          <View style={styles.logo}><Text style={styles.logoText}>⚽</Text><Text style={styles.logoBrain}>AI</Text></View>
          <View><Text style={styles.brand}>MatchMind AI</Text><Text style={styles.sub}>مساعدك الذكي في eFootball</Text></View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabs}>
          {sections.map(s => (
            <TouchableOpacity key={s} onPress={() => setTab(s)} style={[styles.tab, tab === s && styles.activeTab]}>
              <Text style={[styles.tabText, tab === s && styles.activeTabText]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.heading}>{title}</Text>

        {tab === 'التشكيلة' && <>
          <View style={styles.panel}>
            <Text style={styles.panelTitle}>ملعب الفريق</Text>
            <View style={styles.pitch}>
              <View style={styles.centerLine} /><View style={styles.centerCircle} />
              <View style={styles.boxTop} /><View style={styles.boxBottom} />
              {players.map((p, i) => (
                <TouchableOpacity key={i} onPress={() => updatePlayer(i)} style={[styles.player, { left: `${p.x}%`, top: `${p.y}%` }]}>
                  <Text style={styles.playerLabel}>{p.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.hint}>اضغط على أي مركز لتحديد اسمه. هذه نسخة أولية تجريبية.</Text>
          </View>
          <View style={styles.panel}>
            <Text style={styles.panelTitle}>الخطة</Text>
            <View style={styles.formationRow}>
              {formations.map(f => <TouchableOpacity key={f} onPress={() => setFormation(f)} style={[styles.formation, formation === f && styles.formationActive]}><Text style={styles.formationText}>{f}</Text></TouchableOpacity>)}
            </View>
            <Text style={styles.hint}>الخطة المختارة: {formation}</Text>
          </View>
        </>}

        {tab === 'مدرب AI' && <View style={styles.panel}>
          <Text style={styles.panelTitle}>AI Coach</Text>
          <Text style={styles.body}>مساحة تجهيز مدرب ذكي لتحليل التشكيلة واقتراح التكتيكات.</Text>
          <Text style={styles.hint}>تحليل الصور والاقتراحات الذكية يحتاجان إلى ربط خدمة ذكاء اصطناعي لاحقًا.</Text>
        </View>}

        {tab === 'الديفيجن' && <View style={styles.panel}>
          <Text style={styles.panelTitle}>متابعة الديفيجن</Text>
          <Text style={styles.big}>{division}</Text>
          <TouchableOpacity style={styles.action} onPress={() => setDivision(division === 'Division 5' ? 'Division 4' : 'Division 5')}><Text style={styles.actionText}>تغيير المستوى التجريبي</Text></TouchableOpacity>
          <Text style={styles.hint}>المتابعة التلقائية لنتائج اللعبة غير متاحة قبل وجود مصدر بيانات أو إدخال يدوي.</Text>
        </View>}

        {tab === 'الإنترنت' && <View style={styles.panel}>
          <Text style={styles.panelTitle}>مساعد الاتصال</Text>
          <Text style={styles.body}>يمكن لاحقًا إضافة فحص اتصال وقياس Ping.</Text>
          <Text style={styles.hint}>لا يوجد VPN مدمج في هذه النسخة. تشغيل VPN حقيقي يحتاج مزود خدمة وبنية آمنة وصلاحيات أندرويد.</Text>
        </View>}

        {tab === 'الأخبار' && <View style={styles.panel}>
          <Text style={styles.panelTitle}>أخبار وتحديثات eFootball</Text>
          <Text style={styles.body}>سيتم ربط الأخبار بمصدر موثوق في مرحلة لاحقة.</Text>
          <Text style={styles.hint}>لا تعرض هذه النسخة أخبارًا مباشرة حاليًا.</Text>
        </View>}

        <View style={styles.footer}><Text style={styles.footerText}>MATCHMIND AI • نسخة تأسيسية 0.1</Text></View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#07111F' },
  page: { padding: 18, paddingBottom: 42 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 13, marginTop: 12, marginBottom: 22 },
  logo: { width: 58, height: 58, borderRadius: 18, backgroundColor: '#142C4B', borderWidth: 1, borderColor: '#36B8FF', alignItems: 'center', justifyContent: 'center' },
  logoText: { fontSize: 25 }, logoBrain: { color: '#72D5FF', fontWeight: '900', fontSize: 10, marginTop: -4 },
  brand: { color: '#FFFFFF', fontSize: 23, fontWeight: '900' },
  sub: { color: '#8FA8C5', fontSize: 12, marginTop: 3 },
  tabs: { flexGrow: 0, marginBottom: 22 },
  tab: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 20, backgroundColor: '#101F33', marginRight: 8 },
  activeTab: { backgroundColor: '#176B9E' }, tabText: { color: '#A9BCD0', fontWeight: '700' }, activeTabText: { color: '#FFFFFF' },
  heading: { color: '#FFFFFF', fontSize: 24, fontWeight: '900', marginBottom: 14 },
  panel: { backgroundColor: '#0D1B2D', borderRadius: 20, borderWidth: 1, borderColor: '#203B5B', padding: 15, marginBottom: 14 },
  panelTitle: { color: '#EAF6FF', fontSize: 17, fontWeight: '800', marginBottom: 13 },
  pitch: { height: 410, borderRadius: 14, backgroundColor: '#126044', borderWidth: 2, borderColor: '#78C9A4', overflow: 'hidden', position: 'relative' },
  centerLine: { position: 'absolute', top: '50%', left: 0, right: 0, height: 1, backgroundColor: '#A9E3C8' },
  centerCircle: { position: 'absolute', width: 95, height: 95, borderRadius: 48, borderWidth: 1, borderColor: '#A9E3C8', left: '50%', top: '50%', marginLeft: -48, marginTop: -48 },
  boxTop: { position: 'absolute', top: 0, left: '27%', width: '46%', height: 62, borderWidth: 1, borderColor: '#A9E3C8', borderTopWidth: 0 },
  boxBottom: { position: 'absolute', bottom: 0, left: '27%', width: '46%', height: 62, borderWidth: 1, borderColor: '#A9E3C8', borderBottomWidth: 0 },
  player: { position: 'absolute', width: 42, height: 42, marginLeft: -21, marginTop: -21, borderRadius: 22, backgroundColor: '#E7F5FF', borderWidth: 2, borderColor: '#39B9FF', alignItems: 'center', justifyContent: 'center' },
  playerLabel: { color: '#09213A', fontWeight: '900', fontSize: 10 },
  hint: { color: '#8DA6C2', fontSize: 12, lineHeight: 19, marginTop: 12 },
  formationRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  formation: { paddingVertical: 10, paddingHorizontal: 13, borderRadius: 12, backgroundColor: '#172B43' },
  formationActive: { backgroundColor: '#176B9E' }, formationText: { color: '#FFFFFF', fontWeight: '800' },
  body: { color: '#E3EDF7', fontSize: 15, lineHeight: 24 },
  big: { color: '#69CFFF', fontSize: 28, fontWeight: '900', marginVertical: 8 },
  action: { backgroundColor: '#176B9E', padding: 12, borderRadius: 12, alignSelf: 'flex-start', marginTop: 10 },
  actionText: { color: '#FFFFFF', fontWeight: '800' },
  footer: { alignItems: 'center', paddingVertical: 16 }, footerText: { color: '#5F7895', fontSize: 11, letterSpacing: 1 }
});
