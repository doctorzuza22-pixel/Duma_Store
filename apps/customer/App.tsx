import React,{useState} from 'react';
import {SafeAreaView,View,Text,TextInput,Pressable,ScrollView,StyleSheet,Alert} from 'react-native';
import {StatusBar} from 'expo-status-bar';
import {Image} from 'expo-image';
import {initializeApp,getApps} from 'firebase/app';
import {getAuth,createUserWithEmailAndPassword,signInWithEmailAndPassword} from 'firebase/auth';
const config={apiKey:process.env.EXPO_PUBLIC_FIREBASE_API_KEY,authDomain:process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,projectId:process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,appId:process.env.EXPO_PUBLIC_FIREBASE_APP_ID};
const ready=Boolean(config.apiKey&&config.projectId&&config.appId);
const auth=ready?getAuth(getApps().length?getApps()[0]:initializeApp(config)):null;
const logo='https://raw.githubusercontent.com/doctorzuza22-pixel/DUMA-Browser/main/app/src/main/assets/duma_logo.jpg';
export default function App(){
 const[email,setEmail]=useState(''),[password,setPassword]=useState(''),[mode,setMode]=useState<'login'|'register'>('login'),[signedIn,setSignedIn]=useState('');
 async function submit(){if(!auth)return Alert.alert('Setup required','Add Firebase values to apps/customer/.env first.');try{const c=mode==='register'?await createUserWithEmailAndPassword(auth,email.trim(),password):await signInWithEmailAndPassword(auth,email.trim(),password);setSignedIn(c.user.email??email);}catch(e:any){Alert.alert('Account issue',e.message??'Please try again.');}}
 return <SafeAreaView style={s.safe}><StatusBar style="light"/><ScrollView contentContainerStyle={s.page}>
 <View style={s.header}><Image source={{uri:logo}} contentFit="contain" style={s.logo}/><Text style={s.brand}>DUMA STORE</Text><Text style={s.tag}>YOUR MARKET. YOUR CHOICE.</Text></View>
 <View style={s.panel}><Text style={s.heading}>{signedIn?'Welcome to DUMA STORE':mode==='login'?'Welcome back':'Create your account'}</Text>{signedIn?<Text style={s.muted}>Signed in as {signedIn}. Shopping catalogue and checkout will be connected in the next stage.</Text>:<>
 <Text style={s.muted}>Shop South African stores in one place.</Text><TextInput style={s.input} placeholder="Email address" placeholderTextColor="#87948B" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail}/><TextInput style={s.input} placeholder="Password (at least 6 characters)" placeholderTextColor="#87948B" secureTextEntry value={password} onChangeText={setPassword}/>
 <Pressable style={s.primary} onPress={submit}><Text style={s.primaryText}>{mode==='login'?'SIGN IN':'CREATE ACCOUNT'}</Text></Pressable><Pressable onPress={()=>setMode(mode==='login'?'register':'login')}><Text style={s.link}>{mode==='login'?'New here? Create an account':'Already registered? Sign in'}</Text></Pressable>{!ready&&<Text style={s.warning}>Preview mode — Firebase is not configured.</Text>}</>}</View>
 <Text style={s.footer}>Built for South Africa • Prices in ZAR</Text></ScrollView></SafeAreaView>;
}
const s=StyleSheet.create({safe:{flex:1,backgroundColor:'#0B1711'},page:{flexGrow:1,padding:22,justifyContent:'center'},header:{alignItems:'center',marginBottom:30},logo:{width:132,height:132,backgroundColor:'#fff',borderRadius:20},brand:{color:'#F1C75B',fontSize:27,fontWeight:'900',letterSpacing:1.2,marginTop:14},tag:{color:'#D7E4DB',fontSize:11,letterSpacing:2,marginTop:5},panel:{backgroundColor:'#14271C',borderRadius:20,padding:22,borderWidth:1,borderColor:'#294A36'},heading:{fontSize:23,fontWeight:'800',color:'#fff'},muted:{color:'#B5C5BA',marginTop:7,marginBottom:20},input:{backgroundColor:'#F7F8F5',borderRadius:11,padding:15,marginBottom:12,color:'#17251B'},primary:{backgroundColor:'#D5AD43',padding:16,borderRadius:11,alignItems:'center',marginTop:4},primaryText:{fontWeight:'900',color:'#13251A',letterSpacing:1},link:{color:'#E8C968',textAlign:'center',padding:17,fontWeight:'700'},warning:{color:'#F0C66A',textAlign:'center',fontSize:12,marginTop:8},footer:{color:'#87978C',textAlign:'center',marginTop:25,fontSize:12}});