import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useContacts } from '../context';
import DeleteModal from './DeleteModal';

const ContactList = () => {
  const navigate = useNavigate();
  const { contacts, loading, error, deleteContact } = useContacts();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [contactToDelete, setContactToDelete] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('default');

  // Handle edit button click
  const handleEditClick = (contactId) => {
    navigate(`/edit/${contactId}`);
  };

  // Handle delete button click
  const handleDeleteClick = (contact) => {
    setContactToDelete(contact);
    setShowDeleteModal(true);
  };

  // Handle delete confirmation
  const handleDeleteConfirm = async () => {
    if (!contactToDelete) return;

    setDeleteLoading(true);
    try {
      await deleteContact(contactToDelete.id);
      setShowDeleteModal(false);
      setContactToDelete(null);
    } catch (error) {
      console.error('Failed to delete contact:', error);
    } finally {
      setDeleteLoading(false);
    }
  };

  // Handle delete cancel
  const handleDeleteCancel = () => {
    setShowDeleteModal(false);
    setContactToDelete(null);
  };

  // Filter and sort contacts
  const filteredAndSortedContacts = () => {
    let filtered = contacts.filter(contact =>
      `${contact.firstName} ${contact.lastName} ${contact.email} ${contact.phone}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );

    switch (sortBy) {
      case '1': // First Name A-Z
        return filtered.sort((a, b) => a.firstName.localeCompare(b.firstName));
      case '2': // Last Name A-Z
        return filtered.sort((a, b) => a.lastName.localeCompare(b.lastName));
      case '3': // Oldest to First (by ID)
        return filtered.sort((a, b) => a.id - b.id);
      default:
        return filtered;
    }
  };

  if (loading && contacts.length === 0) {
    return (
      <div className="container mt-4">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading contacts...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger" role="alert">
          <i className="fa fa-exclamation-triangle me-2"></i>
          Error: {error}
        </div>
      </div>
    );
  }

  const displayContacts = filteredAndSortedContacts();

  return (
    <>
      <main className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="card">
                <div className="card-header card-title">
                  <div className="d-flex align-items-center justify-content-between">
                    <h2>All Contacts</h2>
                    <div className="input-group w-50">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="search contact"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                      <button
                        className="btn btn-success"
                        type="button"
                        id="button-addon2"
                      >
                        Search
                      </button>
                    </div>
                    <div>
                      <button 
                        onClick={() => navigate('/add')}
                        className="btn btn-success"
                      >
                        <i className="fa fa-plus-circle"></i> Add New
                      </button>
                    </div>
                  </div>
                </div>
                <div className="d-flex align-items-center justify-content-between p-3">
                  <div className="fs-2">
                    <i className="fa fa-filter text-success"></i> Filter
                  </div>
                  <select 
                    className="form-select" 
                    aria-label="Default select example"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="default">Default</option>
                    <option value="1">First Name (A → Z)</option>
                    <option value="2">Last Name (A → Z)</option>
                    <option value="3">Oldest To First</option>
                  </select>
                </div>
                <div className="card-body">
                  {displayContacts.length === 0 ? (
                    <div className="text-center py-5">
                      <i className="fa fa-users fa-4x text-muted mb-4"></i>
                      <h4 className="text-muted mb-3">
                        {searchTerm ? 'No contacts found matching your search' : 'No contacts available'}
                      </h4>
                      <p className="text-muted mb-4">
                        {searchTerm 
                          ? 'Try adjusting your search terms or clear the search to see all contacts.' 
                          : 'You haven\'t added any contacts yet. Start building your contact list!'
                        }
                      </p>
                      {!searchTerm && (
                        <button 
                          onClick={() => navigate('/add')}
                          className="btn btn-success btn-lg"
                        >
                          <i className="fa fa-plus-circle me-2"></i>
                          Add Your First Contact
                        </button>
                      )}
                    </div>
                  ) : (
                    <table className="table table-striped table-hover">
                      <thead>
                        <tr>
                          <th scope="col">#</th>
                          <th scope="col">First Name</th>
                          <th scope="col">Last Name</th>
                          <th scope="col">Email</th>
                          <th scope="col">Phone</th>
                          <th scope="col">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {displayContacts.map((contact, index) => (
                          <tr key={contact.id}>
                            <td>{index + 1}</td>
                            <td>{contact.firstName}</td>
                            <td>{contact.lastName}</td>
                            <td>{contact.email}</td>
                            <td>{contact.phone}</td>
                            <td width="150">
                              <button
                                className="btn btn-sm btn-circle btn-outline-info me-1"
                                title="Show"
                                onClick={() => navigate(`/show/${contact.id}`)}
                              >
                                <i className="fa fa-eye"></i>
                              </button>
                              <button
                                className="btn btn-sm btn-circle btn-outline-secondary me-1"
                                title="Edit"
                                onClick={() => handleEditClick(contact.id)}
                                disabled={loading}
                              >
                                <i className="fa fa-edit"></i>
                              </button>
                              <button
                                className="btn btn-sm btn-circle btn-outline-danger"
                                title="Delete"
                                onClick={() => handleDeleteClick(contact)}
                                disabled={loading}
                              >
                                <i className="fa fa-times"></i>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Delete Confirmation Modal */}
      <DeleteModal
        show={showDeleteModal}
        contact={contactToDelete}
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
        loading={deleteLoading}
      />
    </>
  );
};

export default ContactList;









