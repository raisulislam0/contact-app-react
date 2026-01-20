import React from 'react';

const DeleteModal = ({ 
  show, 
  contact, 
  onConfirm, 
  onCancel, 
  loading 
}) => {
  if (!show) return null;

  return (
    <>
      {/* Modal Backdrop */}
      <div 
        className="modal-backdrop fade show" 
        onClick={onCancel}
      ></div>
      
      {/* Modal */}
      <div 
        className="modal fade show" 
        style={{ display: 'block' }}
        tabIndex="-1"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title text-danger">
                <i className="fa fa-exclamation-triangle me-2"></i>
                Confirm Delete
              </h5>
              <button 
                type="button" 
                className="btn-close" 
                onClick={onCancel}
                disabled={loading}
              ></button>
            </div>
            
            <div className="modal-body">
              <p className="mb-3">
                Are you sure you want to delete this contact?
              </p>
              
              {contact && (
                <div className="card bg-light">
                  <div className="card-body">
                    <h6 className="card-title text-primary">
                      {contact.firstName} {contact.lastName}
                    </h6>
                    <p className="card-text mb-1">
                      <i className="fa fa-envelope me-2"></i>
                      {contact.email}
                    </p>
                    <p className="card-text mb-0">
                      <i className="fa fa-phone me-2"></i>
                      {contact.phone}
                    </p>
                  </div>
                </div>
              )}
              
              <div className="alert alert-warning mt-3 mb-0">
                <i className="fa fa-warning me-2"></i>
                <strong>Warning:</strong> This action cannot be undone.
              </div>
            </div>
            
            <div className="modal-footer">
              <button 
                type="button" 
                className="btn btn-secondary" 
                onClick={onCancel}
                disabled={loading}
              >
                <i className="fa fa-times me-2"></i>
                Cancel
              </button>
              
              <button 
                type="button" 
                className="btn btn-danger" 
                onClick={onConfirm}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Deleting...
                  </>
                ) : (
                  <>
                    <i className="fa fa-trash me-2"></i>
                    Delete Contact
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DeleteModal;