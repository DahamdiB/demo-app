import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  FlatList,
  Modal,
} from 'react-native';

function AdminDashboard() {
  const [companyName, setCompanyName] = useState('Nestlé Dairy Supply Chain');
  const [companyAddress, setCompanyAddress] = useState('123 Corporate Avenue, Business District');
  const [contactEmail, setContactEmail] = useState('contact@nestle-dairy.com');
  const [contactNumber, setContactNumber] = useState('+1 (555) 123-4567');

  const [modalVisible, setModalVisible] = useState(false);
  const [modalAction, setModalAction] = useState(null);
  const [selectedFarmer, setSelectedFarmer] = useState(null);

  // Mock data - no backend calls
  const [farmers, setFarmers] = useState([
    { id: '1', name: 'John Smith', farmerId: 'FARM-001', status: 'active' },
    { id: '2', name: 'Maria Garcia', farmerId: 'FARM-002', status: 'active' },
    { id: '3', name: 'Ahmed Hassan', farmerId: 'FARM-003', status: 'inactive' },
    { id: '4', name: 'Sarah Johnson', farmerId: 'FARM-004', status: 'active' },
    { id: '5', name: 'David Chen', farmerId: 'FARM-005', status: 'active' },
    { id: '6', name: 'Emma Wilson', farmerId: 'FARM-006', status: 'inactive' },
    { id: '7', name: 'Michael Brown', farmerId: 'FARM-007', status: 'active' },
    { id: '8', name: 'Lisa Anderson', farmerId: 'FARM-008', status: 'active' },
  ]);

  const handleSaveCompanyInfo = () => {
    // No backend logic - just placeholder
    console.log('Save company info:', {
      companyName,
      companyAddress,
      contactEmail,
      contactNumber,
    });
  };

  const showConfirmationModal = (action, farmer) => {
    setModalAction(action);
    setSelectedFarmer(farmer);
    setModalVisible(true);
  };

  const handleConfirmAction = () => {
    if (!selectedFarmer) return;

    if (modalAction === 'deactivate') {
      setFarmers(farmers.map(farmer =>
        farmer.id === selectedFarmer.id
          ? { ...farmer, status: 'inactive' }
          : farmer
      ));
    } else if (modalAction === 'activate') {
      setFarmers(farmers.map(farmer =>
        farmer.id === selectedFarmer.id
          ? { ...farmer, status: 'active' }
          : farmer
      ));
    } else if (modalAction === 'remove') {
      setFarmers(farmers.filter(farmer => farmer.id !== selectedFarmer.id));
    }

    setModalVisible(false);
    setModalAction(null);
    setSelectedFarmer(null);
  };

  const handleCancelModal = () => {
    setModalVisible(false);
    setModalAction(null);
    setSelectedFarmer(null);
  };

  const getStatusColor = (status) => {
    return status === 'active' ? '#34C759' : '#FF9500';
  };

  const getStatusText = (status) => {
    return status === 'active' ? 'Active' : 'Inactive';
  };

  const renderFarmerItem = ({ item }) => (
    <View style={styles.farmerCard}>
      <View style={styles.farmerHeader}>
        <View style={styles.farmerInfo}>
          <Text style={styles.farmerName}>{item.name}</Text>
          <Text style={styles.farmerId}>{item.farmerId}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '20' }]}>
          <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
            {getStatusText(item.status)}
          </Text>
        </View>
      </View>
      <View style={styles.farmerActions}>
        {item.status === 'active' ? (
          <TouchableOpacity
            style={[styles.actionButton, styles.deactivateButton]}
            onPress={() => showConfirmationModal('deactivate', item)}
          >
            <Text style={styles.deactivateButtonText}>Deactivate</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.actionButton, styles.activateButton]}
            onPress={() => showConfirmationModal('activate', item)}
          >
            <Text style={styles.activateButtonText}>Activate</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[styles.actionButton, styles.removeButton]}
          onPress={() => showConfirmationModal('remove', item)}
        >
          <Text style={styles.removeButtonText}>Remove</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const getModalTitle = () => {
    if (modalAction === 'deactivate') {
      return 'Deactivate Farmer';
    } else if (modalAction === 'activate') {
      return 'Activate Farmer';
    } else if (modalAction === 'remove') {
      return 'Remove Farmer';
    }
    return 'Confirm Action';
  };

  const getModalMessage = () => {
    if (!selectedFarmer) return '';
    if (modalAction === 'deactivate') {
      return `Are you sure you want to deactivate ${selectedFarmer.name} (${selectedFarmer.farmerId})?`;
    } else if (modalAction === 'activate') {
      return `Are you sure you want to activate ${selectedFarmer.name} (${selectedFarmer.farmerId})?`;
    } else if (modalAction === 'remove') {
      return `Are you sure you want to remove ${selectedFarmer.name} (${selectedFarmer.farmerId})? This action cannot be undone.`;
    }
    return '';
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Admin Dashboard</Text>
          <Text style={styles.headerSubtitle}>System Administration & Management</Text>
        </View>

        {/* Company Information Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Company Information</Text>
          <View style={styles.formCard}>
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Company Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter company name"
                placeholderTextColor="#999"
                value={companyName}
                onChangeText={setCompanyName}
              />
            </View>
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Company Address</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter company address"
                placeholderTextColor="#999"
                value={companyAddress}
                onChangeText={setCompanyAddress}
                multiline
                numberOfLines={2}
              />
            </View>
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Contact Email</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter contact email"
                placeholderTextColor="#999"
                value={contactEmail}
                onChangeText={setContactEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Contact Number</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter contact number"
                placeholderTextColor="#999"
                value={contactNumber}
                onChangeText={setContactNumber}
                keyboardType="phone-pad"
              />
            </View>
            <TouchableOpacity
              style={styles.saveButton}
              onPress={handleSaveCompanyInfo}
            >
              <Text style={styles.saveButtonText}>Save Changes</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Farmer Management Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Farmer Management</Text>
            <Text style={styles.sectionCount}>{farmers.length} farmers</Text>
          </View>
          <FlatList
            data={farmers}
            renderItem={renderFarmerItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            contentContainerStyle={styles.listContent}
          />
        </View>
      </ScrollView>

      {/* Confirmation Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={handleCancelModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{getModalTitle()}</Text>
            <Text style={styles.modalMessage}>{getModalMessage()}</Text>
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalCancelButton]}
                onPress={handleCancelModal}
              >
                <Text style={styles.modalCancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalConfirmButton]}
                onPress={handleConfirmAction}
              >
                <Text style={styles.modalConfirmButtonText}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  sectionCount: {
    fontSize: 14,
    color: '#666',
  },
  formCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    textAlignVertical: 'top',
  },
  saveButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    shadowColor: '#007AFF',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  listContent: {
    gap: 12,
  },
  farmerCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  farmerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  farmerInfo: {
    flex: 1,
    marginRight: 12,
  },
  farmerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  farmerId: {
    fontSize: 14,
    color: '#666',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
  farmerActions: {
    flexDirection: 'row',
    gap: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  actionButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activateButton: {
    backgroundColor: '#34C759',
  },
  deactivateButton: {
    backgroundColor: '#FF9500',
  },
  removeButton: {
    backgroundColor: '#FF3B30',
  },
  activateButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  deactivateButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  removeButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  modalMessage: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
    lineHeight: 22,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCancelButton: {
    backgroundColor: '#e0e0e0',
  },
  modalConfirmButton: {
    backgroundColor: '#FF3B30',
  },
  modalCancelButtonText: {
    color: '#1a1a1a',
    fontSize: 16,
    fontWeight: '600',
  },
  modalConfirmButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default AdminDashboard;

