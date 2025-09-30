import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native'

const inscription = () => {
  const router = useRouter()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const validate = () => {
    if (!username.trim() || !email.trim() || !password) {
      return 'Tous les champs sont requis.'
    }
    // simple email check
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return 'Adresse e‑mail invalide.'
    }
    if (password.length < 6) {
      return 'Le mot de passe doit contenir au moins 6 caractères.'
    }
    if (password !== confirm) {
      return 'Les mots de passe ne correspondent pas.'
    }
    return null
  }

  const handleRegisterPress = async () => {
    setError(null)
    const v = validate()
    if (v) {
      setError(v)
      return
    }

    setLoading(true)
    try {
      // Remplace par appel réel à ton API / auth ici.
      await new Promise((r) => setTimeout(r, 1000))

      // Après inscription, on remplace la stack par /menu pour empêcher le retour
      router.replace('/menu')
    } catch (e) {
      setError("Impossible de s'inscrire. Réessaye.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Créer un compte</Text>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <View style={styles.form}>
          <TextInput
            placeholder="Nom d'utilisateur"
            placeholderTextColor="#999"
            style={styles.input}
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            returnKeyType="next"
          />

          <TextInput
            placeholder="Email"
            placeholderTextColor="#999"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="next"
          />

          <TextInput
            placeholder="Mot de passe"
            placeholderTextColor="#999"
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            returnKeyType="next"
          />

          <TextInput
            placeholder="Confirmer le mot de passe"
            placeholderTextColor="#999"
            style={styles.input}
            value={confirm}
            onChangeText={setConfirm}
            secureTextEntry
            returnKeyType="done"
          />

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={() => router.replace('/menu')}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#000" />
            ) : (
              <Text style={styles.buttonText}>S'inscrire</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.link}
            onPress={() => router.replace('/')}
          >
            <Text style={styles.linkText}>Déjà un compte ? Se connecter</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#0a0a0a',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 26,
    color: '#00fff7',
    fontWeight: '700',
    marginBottom: 18,
  },
  form: {
    width: '100%',
    maxWidth: 420,
    alignItems: 'center',
  },
  input: {
    width: '100%',
    backgroundColor: '#111',
    borderColor: '#222',
    borderWidth: 1,
    color: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginBottom: 12,
  },
  button: {
    width: '100%',
    backgroundColor: '#00fff7',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 6,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#000',
    fontWeight: '700',
  },
  link: {
    marginTop: 12,
  },
  linkText: {
    color: '#aaa',
  },
  error: {
    color: '#ff6b6b',
    marginBottom: 10,
    textAlign: 'center',
  },
})

export default inscription
