import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { TextInput, Button, Title, SegmentedButtons, HelperText } from 'react-native-paper';
import api from '../services/api';

const RegisterScreen = ({ navigation }) => {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('FREELANCER');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleRegister = async () => {
        setLoading(true);
        setError('');
        try {
            await api.post('/auth/register', {
                fullName,
                email,
                password,
                role
            });
            alert('Registration Successful! Please login.');
            navigation.navigate('Login');
        } catch (err) {
            setError(err.response?.data?.message || err.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Title style={styles.title}>Join JobPazar</Title>

            <SegmentedButtons
                value={role}
                onValueChange={setRole}
                buttons={[
                    { value: 'FREELANCER', label: 'Freelancer' },
                    { value: 'EMPLOYER', label: 'Employer' },
                ]}
                style={styles.segment}
            />

            <TextInput
                label="Full Name"
                value={fullName}
                onChangeText={setFullName}
                mode="outlined"
                style={styles.input}
            />
            <TextInput
                label="Email"
                value={email}
                onChangeText={setEmail}
                mode="outlined"
                style={styles.input}
                autoCapitalize="none"
            />
            <TextInput
                label="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                mode="outlined"
                style={styles.input}
            />

            {error ? <HelperText type="error" visible={true}>{error}</HelperText> : null}

            <Button
                mode="contained"
                onPress={handleRegister}
                loading={loading}
                disabled={loading}
                style={styles.button}
            >
                Register
            </Button>
            <Button onPress={() => navigation.navigate('Login')} style={{ marginTop: 10 }}>
                Already have an account? Login
            </Button>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 20,
        justifyContent: 'center',
        backgroundColor: '#fff',
    },
    title: {
        textAlign: 'center',
        marginBottom: 20,
        fontSize: 26,
        fontWeight: 'bold',
        color: '#6200ee',
    },
    input: {
        marginBottom: 10,
    },
    segment: {
        marginBottom: 20,
    },
    button: {
        marginTop: 10,
        padding: 5,
    },
});

export default RegisterScreen;
