import { useEffect, useState } from 'react';
import Modal from '../../components/Modal.jsx';
import ItemForm from '../../components/ItemForm.jsx';
import Spinner from '../../components/Spinner.jsx';
import {
  fetchServices,
  addService,
  updateService,
  deleteService,
  fetchProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from '../../services/dbService.js';

/**
 * CRUD table for services or products (based on the `type` prop).
 * Used at /admin/services and /admin/products.
 */
export default function ManageItems({ type }) {
  const isProduct = type === 'product';

  const fetchAll = isProduct ? fetchProducts : fetchServices;
  const addOne = isProduct ? addProduct : addService;
  const updateOne = isProduct ? updateProduct : updateService;
  const removeOne = isProduct ? deleteProduct : deleteService;

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // { item: null (add) | item (edit) }
  const [notice, setNotice] = useState(null);

  const reload = async () => {
    setLoading(true);
    try {
      const data = await fetchAll();
      setItems(data);
    } catch (err) {
      setNotice({ kind: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type]);

  const handleSave = async (data) => {
    if (modal?.item) {
      await updateOne(modal.item.id, data);
    } else {
      await addOne(data);
    }
    setNotice({ kind: 'success', text: `${type === 'service' ? 'Service' : 'Product'} saved.` });
    await reload();
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Delete this ${type}? This cannot be undone.`)) return;
    try {
      await removeOne(id);
      setNotice({ kind: 'success', text: `${type === 'service' ? 'Service' : 'Product'} deleted.` });
      await reload();
    } catch (err) {
      setNotice({ kind: 'error', text: err.message });
    }
  };

  const handleToggleStock = async (item) => {
    try {
      await updateOne(item.id, { inStock: !item.inStock });
      await reload();
    } catch (err) {
      setNotice({ kind: 'error', text: err.message });
    }
  };

  return (
    <div className="admin-panel">
      <header className="admin-head">
        <div>
          <h1>{isProduct ? 'Products' : 'Services'}</h1>
          <p>{isProduct ? 'Manage your menu and stock.' : 'Manage the services you offer.'}</p>
        </div>
        <button className="btn btn-primary" onClick={() => setModal({ item: null })}>
          + Add {type}
        </button>
      </header>

      {notice && (
        <p
          className={`alert ${notice.kind === 'success' ? 'alert-success' : 'alert-error'}`}
          onClick={() => setNotice(null)}
        >
          {notice.text}
        </p>
      )}

      {loading ? (
        <Spinner />
      ) : items.length === 0 ? (
        <p className="empty-note">
          Nothing here yet. Click “+ Add {type}” to create your first item.
        </p>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                {isProduct && <th>Stock</th>}
                <th className="th-actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="cell-main">
                      {item.image ? (
                        <img
                          className="cell-thumb"
                          src={item.image}
                          alt=""
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      ) : (
                        <span className="cell-emoji">🍕</span>
                      )}
                      <div>
                        <strong>{item.name}</strong>
                        {item.description && <span className="cell-desc">{item.description}</span>}
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="tag">{item.category}</span>
                  </td>
                  <td>{Number(item.price) > 0 ? `$${Number(item.price).toFixed(2)}` : 'Free'}</td>
                  {isProduct && (
                    <td>
                      <button
                        className={`btn btn-xs ${item.inStock ? 'btn-success' : 'btn-ghost'}`}
                        onClick={() => handleToggleStock(item)}
                        title="Toggle stock"
                      >
                        {item.inStock ? 'In stock' : 'Out'}
                      </button>
                    </td>
                  )}
                  <td>
                    <div className="row-actions">
                      <button className="btn btn-outline btn-xs" onClick={() => setModal({ item })}>
                        Edit
                      </button>
                      <button className="btn btn-danger btn-xs" onClick={() => handleDelete(item.id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modal && (
        <Modal
          title={`${modal.item ? `Edit ${type}` : `Add ${type}`}`}
          onClose={() => setModal(null)}
        >
          <ItemForm
            type={type}
            initial={modal.item}
            onSubmit={handleSave}
            onClose={() => setModal(null)}
          />
        </Modal>
      )}
    </div>
  );
}
