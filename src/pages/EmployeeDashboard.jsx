import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  FlatList,
} from 'react-native';

function EmployeeDashboard() {
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data - no backend calls
  const mockFarmers = [
    { id: '1', name: 'John Smith', price: 45.50, quantity: 120 },
    { id: '2', name: 'Maria Garcia', price: 42.00, quantity: 95 },
    { id: '3', name: 'Ahmed Hassan', price: 48.75, quantity: 150 },
    { id: '4', name: 'Sarah Johnson', price: 44.25, quantity: 80 },
    { id: '5', name: 'David Chen', price: 46.00, quantity: 110 },
    { id: '6', name: 'Emma Wilson', price: 43.50, quantity: 105 },
    { id: '7', name: 'Michael Brown', price: 47.25, quantity: 130 },
    { id: '8', name: 'Lisa Anderson', price: 45.00, quantity: 100 },
  ];

  const totalFarmers = mockFarmers.length;
  const pendingOrders = 12; // Mock data

  // Filter farmers based on search query
  const filteredFarmers = mockFarmers.filter((farmer) =>
    farmer.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateOrder = () => {
    // No backend logic - just placeholder
    console.log('Create order button pressed');
  };

  const renderFarmerItem = ({ item }) => (
    <View style={styles.farmerCard}>
      <View style={styles.farmerInfo}>
        <Text style={styles.farmerName}>{item.name}</Text>
        <View style={styles.farmerDetails}>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Price</Text>
            <Text style={styles.detailValue}>${item.price.toFixed(2)}</Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Quantity</Text>
            <Text style={styles.detailValue}>{item.quantity} L</Text>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Employee Dashboard</Text>
          <Text style={styles.headerSubtitle}>Dairy Supply Chain Management</Text>
        </View>

        {/* KPI Cards */}
        <View style={styles.kpiContainer}>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiValue}>{totalFarmers}</Text>
            <Text style={styles.kpiLabel}>Total Farmers</Text>
          </View>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiValue}>{pendingOrders}</Text>
            <Text style={styles.kpiLabel}>Pending Orders</Text>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search farmers by name..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        {/* Farmers List Header */}
        <View style={styles.listHeader}>
          <Text style={styles.listHeaderText}>Farmers List</Text>
          <Text style={styles.listHeaderCount}>
            {filteredFarmers.length} {filteredFarmers.length === 1 ? 'farmer' : 'farmers'}
          </Text>
        </View>

        {/* Farmers List */}
        <FlatList
          data={filteredFarmers}
          renderItem={renderFarmerItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          contentContainerStyle={styles.listContent}
        />

        {/* Create Order Button */}
        <TouchableOpacity
          style={styles.createOrderButton}
          onPress={handleCreateOrder}
        >
          <Text style={styles.createOrderButtonText}>Create New Order</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 24,
  },
  header: {
    marginBottom: 24,
    paddingTop: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  kpiContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  kpiCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  kpiValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 4,
  },
  kpiLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  searchContainer: {
    marginBottom: 20,
  },
  searchInput: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  listHeaderText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  listHeaderCount: {
    fontSize: 14,
    color: '#666',
  },
  listContent: {
    gap: 12,
  },
  farmerCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  farmerInfo: {
    flex: 1,
  },
  farmerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  farmerDetails: {
    flexDirection: 'row',
    gap: 24,
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
  },
  createOrderButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
    shadowColor: '#007AFF',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  createOrderButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default EmployeeDashboard;

