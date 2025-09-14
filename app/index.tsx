// app/index.tsx
import { Redirect } from 'expo-router';

export default function StartPage() {
  // Reindirizza l'utente dalla root dell'app alla prima scheda
  return <Redirect href="/home" />;
}