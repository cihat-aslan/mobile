import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Card, Title, Paragraph, FAB, Badge, Text } from 'react-native-paper';
import api from '../services/api';

const HomeScreen = ({ navigation, route }) => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    // Basic user info passed from Login
    const { user } = route.params || {};
    const isEmployer = user?.role === 'EMPLOYER';

    const fetchJobs = async () => {
        setLoading(true);
        try {
            const endpoint = isEmployer ? '/jobs/my' : '/jobs';
            const response = await api.get(endpoint);
            setJobs(response.data);
        } catch (error) {
            alert('Error fetching jobs: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
        // Add listener to refresh when focusing back
        const unsubscribe = navigation.addListener('focus', () => {
            fetchJobs();
        });
        return unsubscribe;
    }, [navigation]);

    const renderItem = ({ item }) => (
        <Card
            style={styles.card}
            onPress={() => navigation.navigate('JobDetail', { jobId: item.id, isEmployer })}
        >
            <Card.Content>
                <Title>{item.title}</Title>
                <Paragraph numberOfLines={2}>{item.description}</Paragraph>
                <View style={styles.row}>
                    <Badge style={styles.badge}>{item.status}</Badge>
                    <Text style={styles.budget}>${item.budget}</Text>
                </View>
            </Card.Content>
        </Card>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={jobs}
                renderItem={renderItem}
                keyExtractor={item => item.id.toString()}
                onRefresh={fetchJobs}
                refreshing={loading}
                contentContainerStyle={styles.list}
                ListEmptyComponent={<Text style={styles.empty}>No jobs found. {isEmployer ? 'Create one!' : 'Check back later.'}</Text>}
            />

            {isEmployer && (
                <FAB
                    style={styles.fab}
                    icon="plus"
                    label="Post Job"
                    onPress={() => navigation.navigate('PostJob')}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f6f6f6',
    },
    list: {
        padding: 10,
    },
    card: {
        marginBottom: 10,
        elevation: 4,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    badge: {
        backgroundColor: '#6200ee',
    },
    budget: {
        fontWeight: 'bold',
        color: '#03dac4',
    },
    fab: {
        position: 'absolute',
        margin: 16,
        right: 0,
        bottom: 0,
        backgroundColor: '#6200ee',
    },
    empty: {
        textAlign: 'center',
        marginTop: 50,
        fontSize: 16,
        color: '#888',
    },
});

export default HomeScreen;
