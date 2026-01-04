import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { TextInput, Button, Title, HelperText, ActivityIndicator } from 'react-native-paper';
import api from '../services/api';

const PostJobScreen = ({ navigation }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [budget, setBudget] = useState('');
    const [requiredSkills, setSkills] = useState('');
    const [loading, setLoading] = useState(false);
    const [aiLoading, setAiLoading] = useState(false);

    const handlePost = async () => {
        if (!title || !description || !budget) {
            Alert.alert('Error', 'Please fill all required fields');
            return;
        }
        setLoading(true);
        try {
            await api.post('/jobs', {
                title,
                description,
                budget: parseFloat(budget),
                requiredSkills
            });
            Alert.alert('Success', 'Job Posted Successfully');
            navigation.goBack();
        } catch (error) {
            Alert.alert('Error', error.response?.data?.message || error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleAiEnhance = async () => {
        if (!title || !description) {
            Alert.alert('AI Tip', 'Enter a draft title and description first.');
            return;
        }
        setAiLoading(true);
        try {
            const response = await api.post('/ai/enhance-job', { title, description });
            setDescription(response.data.enhanced_description);
            Alert.alert('AI Magic', 'Description enhanced successfully!');
        } catch (error) {
            Alert.alert('AI Error', 'Failed to generate content: ' + error.message);
        } finally {
            setAiLoading(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Title style={styles.header}>Create New Job</Title>

            <TextInput
                label="Job Title"
                value={title}
                onChangeText={setTitle}
                mode="outlined"
                style={styles.input}
            />

            <TextInput
                label="Budget ($)"
                value={budget}
                onChangeText={setBudget}
                keyboardType="numeric"
                mode="outlined"
                style={styles.input}
            />

            <TextInput
                label="Required Skills (comma separated)"
                value={requiredSkills}
                onChangeText={setSkills}
                mode="outlined"
                style={styles.input}
                placeholder="e.g. Java, React, Photoshop"
            />

            <TextInput
                label="Job Description"
                value={description}
                onChangeText={setDescription}
                mode="outlined"
                multiline
                numberOfLines={6}
                style={styles.input}
            />

            <Button
                icon="magic-staff"
                mode="outlined"
                onPress={handleAiEnhance}
                loading={aiLoading}
                disabled={aiLoading}
                style={styles.aiButton}
                textColor="#6200ee"
            >
                Enhance with AI
            </Button>

            <Button
                mode="contained"
                onPress={handlePost}
                loading={loading}
                disabled={loading || aiLoading}
                style={styles.postButton}
            >
                Post Job
            </Button>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#fff',
        flexGrow: 1,
    },
    header: {
        marginBottom: 20,
        textAlign: 'center',
        color: '#333',
    },
    input: {
        marginBottom: 15,
        backgroundColor: '#fff',
    },
    aiButton: {
        marginBottom: 20,
        borderColor: '#6200ee',
    },
    postButton: {
        padding: 5,
        marginTop: 10,
    },
});

export default PostJobScreen;
