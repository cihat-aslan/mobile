import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert, Modal } from 'react-native';
import { Text, Title, Paragraph, Button, Portal, Provider, TextInput, ActivityIndicator, Divider } from 'react-native-paper';
import api from '../services/api';

const JobDetailScreen = ({ navigation, route }) => {
    const { jobId, isEmployer, user } = route.params; // Make sure to pass 'user' from Home if needed for AI name
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [modalVisible, setModalVisible] = useState(false);
    const [coverLetter, setCoverLetter] = useState('');
    const [aiLoading, setAiLoading] = useState(false);
    const [applyLoading, setApplyLoading] = useState(false);

    useEffect(() => {
        fetchJobDetails();
    }, []);

    const fetchJobDetails = async () => {
        try {
            const response = await api.get(`/jobs/${jobId}`);
            setJob(response.data);
        } catch (error) {
            Alert.alert('Error', 'Failed to fetch job: ' + error.message);
            navigation.goBack();
        } finally {
            setLoading(false);
        }
    };

    const handleApply = async () => {
        setApplyLoading(true);
        try {
            await api.post('/applications', { jobId, coverLetter });
            Alert.alert('Success', 'Application submitted!');
            setModalVisible(false);
        } catch (error) {
            Alert.alert('Error', 'Failed to apply: ' + (error.response?.data?.message || error.message));
        } finally {
            setApplyLoading(false);
        }
    };

    const generateCoverLetter = async () => {
        setAiLoading(true);
        try {
            // We assume user skills are stored or we ask for them. For now, hardcode or use job reqs.
            const skills = job.requiredSkills || 'General Freelancer Skills';
            const name = 'Freelancer'; // Ideally passed from route/context

            const response = await api.post('/ai/cover-letter', {
                jobTitle: job.title,
                skills,
                name
            });
            setCoverLetter(response.data.cover_letter);
        } catch (error) {
            Alert.alert('AI Error', 'Failed to generate letter: ' + error.message);
        } finally {
            setAiLoading(false);
        }
    };

    if (loading) return <ActivityIndicator style={styles.loader} />;
    if (!job) return null;

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scroll}>
                <Title style={styles.title}>{job.title}</Title>
                <Text style={styles.status}>{job.status}</Text>
                <Divider style={styles.divider} />

                <Title style={styles.sectionTitle}>Budget</Title>
                <Text style={styles.text}>${job.budget}</Text>

                <Title style={styles.sectionTitle}>Skills Required</Title>
                <Text style={styles.text}>{job.requiredSkills}</Text>

                <Title style={styles.sectionTitle}>Description</Title>
                <Paragraph style={styles.text}>{job.description}</Paragraph>

                {!isEmployer && (
                    <Button
                        mode="contained"
                        onPress={() => setModalVisible(true)}
                        style={styles.applyBtn}
                    >
                        Apply Now
                    </Button>
                )}
            </ScrollView>

            <Modal visible={modalVisible} animationType="slide" transparent>
                <View style={styles.modalView}>
                    <Title>Apply for this Job</Title>
                    <TextInput
                        label="Cover Letter"
                        value={coverLetter}
                        onChangeText={setCoverLetter}
                        multiline
                        numberOfLines={6}
                        mode="outlined"
                        style={styles.input}
                    />

                    <Button
                        icon="star-face"
                        onPress={generateCoverLetter}
                        loading={aiLoading}
                        disabled={aiLoading}
                        style={styles.aiBtn}
                    >
                        Write with AI
                    </Button>

                    <View style={styles.modalActions}>
                        <Button onPress={() => setModalVisible(false)}>Cancel</Button>
                        <Button mode="contained" onPress={handleApply} loading={applyLoading} disabled={applyLoading}>
                            Submit
                        </Button>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    scroll: { padding: 20 },
    loader: { flex: 1, justifyContent: 'center' },
    title: { fontSize: 24, fontWeight: 'bold', color: '#6200ee' },
    status: { color: '#888', marginBottom: 10 },
    divider: { marginVertical: 10 },
    sectionTitle: { fontSize: 18, marginTop: 15, fontWeight: '600' },
    text: { fontSize: 16, marginTop: 5, lineHeight: 24 },
    applyBtn: { marginTop: 30, padding: 5 },

    modalView: {
        flex: 1,
        backgroundColor: 'white',
        marginTop: 100,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        elevation: 5,
        padding: 20
    },
    input: { maxHeight: 200, marginVertical: 10 },
    aiBtn: { alignSelf: 'flex-start', marginBottom: 20 },
    modalActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10 }
});

export default JobDetailScreen;
