import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useContacts } from '../context';
import DeleteModal from './DeleteModal';

const ShowContact = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { getContact, deleteContact, loading } = useContacts();
  
  const [contact, setContact] = useState(null);
  const [loadingContact, setLoadingContact] = useState(true);
  const [contactNotFound, setContactNotFound] = useState(false);
  const [error, setError] = useState('');
  
  // Delete modal states
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Load contact data on component mount
  useEffect(() => {
    const loadContact = async () => {
      try {
        setLoadingContact(true);
        setError('');
        const contactData = await getContact(id);
        setContact(contactData);
      } catch (error) {
        setContactNotFound(true);
        setError('Contact not found');
      } finally {
        setLoadingContact(false);
      }
    };

    if (id) {
      loadContact();
    }
  }, [id, getContact]);

  // Handle delete button click
  const handleDeleteClick = () => {
    setShowDeleteModal(true);
  };

  // Handle delete confirmation
  const handleDeleteConfirm = async () => {
    if (!contact) return;

    setDeleteLoading(true);
    try {
      await deleteContact(contact.id);
      setShowDeleteModal(false);
      // Navigate back to contact list after successful deletion
      navigate('/');
    } catch (error) {
      console.error('Failed to delete contact:', error);
      setError('Failed to delete contact. Please try again.');
    } finally {
      setDeleteLoading(false);
    }
  };

  // Handle delete cancel
  const handleDeleteCancel = () => {
    setShowDeleteModal(false);
  };

  // Handle edit button click
  const handleEditClick = () => {
    navigate(`/edit/${contact.id}`);
  };

  // Loading state
  if (loadingContact) {
    return (
      <div className="container mt-4">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading contact details...</p>
        </div>
      </div>
    );
  }

  // Contact not found
  if (contactNotFound || !contact) {
    return (
      <main className="py-5">
        <div className="container">
          <div className="row justify-content-md-center">
            <div className="col-md-8">
              <div className="alert alert-danger" role="alert">
                <i className="fa fa-exclamation-triangle me-2"></i>
                <strong>Contact Not Found</strong>
                <p className="mb-0 mt-2">The contact you're looking for doesn't exist.</p>
              </div>
              <div className="text-center">
                <button 
                  className="btn btn-primary"
                  onClick={() => navigate('/')}
                >
                  <i className="fa fa-arrow-left me-2"></i>
                  Back to Contact List
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <>
      <main className="py-5">
        <div className="container">
          <div className="row justify-content-md-center">
            <div className="col-md-8">
              <div className="card">
                <div className="card-header card-title">
                  <strong>Contact Details</strong>
                </div>
                <div className="card-body">
                  {error && (
                    <div className="alert alert-danger" role="alert">
                      <i className="fa fa-exclamation-triangle me-2"></i>
                      {error}
                    </div>
                  )}
                  
                  <div className="row">
                    <div className="col-md-12">
                      <div className="form-group row">
                        <label htmlFor="first_name" className="col-md-3 col-form-label">
                          First Name
                        </label>
                        <div className="col-md-9">
                          <p className="form-control-plaintext text-muted">
                            {contact.firstName}
                          </p>
                        </div>
                      </div>

                      <div className="form-group row">
                        <label htmlFor="last_name" className="col-md-3 col-form-label">
                          Last Name
                        </label>
                        <div className="col-md-9">
                          <p className="form-control-plaintext text-muted">
                            {contact.lastName}
                          </p>
                        </div>
                      </div>

                      <div className="form-group row">
                        <label htmlFor="email" className="col-md-3 col-form-label">
                          Email
                        </label>
                        <div className="col-md-9">
                          <p className="form-control-plaintext text-muted">
                            {contact.email}
                          </p>
                        </div>
                      </div>

                      <div className="form-group row">
                        <label htmlFor="phone" className="col-md-3 col-form-label">
                          Phone
                        </label>
                        <div className="col-md-9">
                          <p className="form-control-plaintext text-muted">
                            {contact.phone}
                          </p>
                        </div>
                      </div>

                      <div className="form-group row">
                        <label htmlFor="address" className="col-md-3 col-form-label">
                          Address
                        </label>
                        <div className="col-md-9">
                          <p className="form-control-plaintext text-muted">
                            {contact.address}
                          </p>
                        </div>
                      </div>

                      <hr />

                      <div className="form-group row mb-0">
                        <div className="col-md-9 offset-md-3">
                          <button 
                            className="btn btn-info me-2"
                            onClick={handleEditClick}
                            disabled={loading}
                          >
                            <i className="fa fa-edit me-1"></i>
                            Edit
                          </button>
                          <button 
                            className="btn btn-outline-danger me-2"
                            onClick={handleDeleteClick}
                            disabled={loading}
                          >
                            <i className="fa fa-trash me-1"></i>
                            Delete
                          </button>
                          <button 
                            className="btn btn-outline-secondary"
                            onClick={() => navigate('/')}
                          >
                            <i className="fa fa-arrow-left me-1"></i>
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Delete Confirmation Modal */}
      <DeleteModal
        show={showDeleteModal}
        contact={contact}
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
        loading={deleteLoading}
      />
    </>
  );
};

export default ShowContact;