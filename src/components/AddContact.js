import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useContacts } from '../context';

const AddContact = () => {
  const navigate = useNavigate();
  const { addContact, loading } = useContacts();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: ''
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!validateForm()) {
      return;
    }

    try {
      await addContact(formData);
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: ''
      });
      // Navigate back to contact list
      navigate('/');
    } catch (error) {
      setSubmitError('Failed to add contact. Please try again.');
    }
  };

  return (
    <main className="py-5">
      <div className="container">
        <div className="row justify-content-md-center">
          <div className="col-md-8">
            <div className="card">
              <div className="card-header card-title">
                <strong>Add New Contact</strong>
              </div>
              <div className="card-body">
                {submitError && (
                  <div className="alert alert-danger" role="alert">
                    <i className="fa fa-exclamation-triangle me-2"></i>
                    {submitError}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-12">
                      <div className="form-group row">
                        <label htmlFor="first_name" className="col-md-3 col-form-label">
                          First Name
                        </label>
                        <div className="col-md-9">
                          <input
                            type="text"
                            name="firstName"
                            id="first_name"
                            className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                            value={formData.firstName}
                            onChange={handleChange}
                          />
                          {errors.firstName && (
                            <div className="invalid-feedback">{errors.firstName}</div>
                          )}
                        </div>
                      </div>

                      <div className="form-group row">
                        <label htmlFor="last_name" className="col-md-3 col-form-label">
                          Last Name
                        </label>
                        <div className="col-md-9">
                          <input
                            type="text"
                            name="lastName"
                            id="last_name"
                            className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                            value={formData.lastName}
                            onChange={handleChange}
                          />
                          {errors.lastName && (
                            <div className="invalid-feedback">{errors.lastName}</div>
                          )}
                        </div>
                      </div>

                      <div className="form-group row">
                        <label htmlFor="email" className="col-md-3 col-form-label">
                          Email
                        </label>
                        <div className="col-md-9">
                          <input
                            type="email"
                            name="email"
                            id="email"
                            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                            value={formData.email}
                            onChange={handleChange}
                          />
                          {errors.email && (
                            <div className="invalid-feedback">{errors.email}</div>
                          )}
                        </div>
                      </div>

                      <div className="form-group row">
                        <label htmlFor="phone" className="col-md-3 col-form-label">
                          Phone
                        </label>
                        <div className="col-md-9">
                          <input
                            type="text"
                            name="phone"
                            id="phone"
                            className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                            value={formData.phone}
                            onChange={handleChange}
                          />
                          {errors.phone && (
                            <div className="invalid-feedback">{errors.phone}</div>
                          )}
                        </div>
                      </div>

                      <div className="form-group row">
                        <label htmlFor="address" className="col-md-3 col-form-label">
                          Address
                        </label>
                        <div className="col-md-9">
                          <textarea
                            name="address"
                            id="address"
                            rows="3"
                            className={`form-control ${errors.address ? 'is-invalid' : ''}`}
                            value={formData.address}
                            onChange={handleChange}
                          ></textarea>
                          {errors.address && (
                            <div className="invalid-feedback">{errors.address}</div>
                          )}
                        </div>
                      </div>

                      <hr />

                      <div className="form-group row mb-0">
                        <div className="col-md-9 offset-md-3">
                          <button
                            type="submit"
                            className="btn btn-primary me-2"
                            disabled={loading}
                          >
                            {loading ? (
                              <>
                                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                Saving...
                              </>
                            ) : (
                              'Save'
                            )}
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline-secondary"
                            onClick={() => navigate('/')}
                            disabled={loading}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AddContact;

