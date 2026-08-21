import React, { useEffect, useState } from "react";
import { Table, Badge, Form, Button } from "react-bootstrap";
import { toast } from "react-toastify";
import {
  getAllUsersApi,
  updateUserRoleApi,
  updateUserStatusApi,
  deleteUserApi,
} from "../../api/userApi";
import { formatDate } from "../../utils/formatDate";
import Loader from "../../components/Loader";
import ConfirmationModal from "../../components/ConfirmationModal";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await getAllUsersApi();
      setUsers(res.data.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleRoleChange = async (id, role) => {
    try {
      await updateUserRoleApi(id, role);
      toast.success("Role updated");
      loadUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update role");
    }
  };

  const handleStatusToggle = async (user) => {
    try {
      await updateUserStatusApi(user._id, !user.isActive);
      toast.success(`User ${user.isActive ? "deactivated" : "activated"}`);
      loadUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update status");
    }
  };

  const handleDelete = async () => {
    try {
      await deleteUserApi(deleteTarget);
      toast.success("User deleted");
      loadUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete user");
    } finally {
      setDeleteTarget(null);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h2 className="display-font mb-4">Users</h2>
      <Table responsive hover className="bg-white align-middle">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Joined</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td className="small">{u.email}</td>
              <td style={{ width: 140 }}>
                <Form.Select
                  size="sm"
                  value={u.role}
                  onChange={(e) => handleRoleChange(u._id, e.target.value)}
                >
                  <option value="customer">Customer</option>
                  <option value="vendor">Vendor</option>
                  <option value="admin">Admin</option>
                </Form.Select>
              </td>
              <td>
                <Badge bg={u.isActive ? "success" : "secondary"}>
                  {u.isActive ? "Active" : "Inactive"}
                </Badge>
              </td>
              <td className="small">{formatDate(u.createdAt)}</td>
              <td className="text-end">
                <Button
                  size="sm"
                  variant="outline-secondary"
                  className="me-2"
                  onClick={() => handleStatusToggle(u)}
                >
                  {u.isActive ? "Deactivate" : "Activate"}
                </Button>
                <Button size="sm" variant="outline-danger" onClick={() => setDeleteTarget(u._id)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <ConfirmationModal
        show={!!deleteTarget}
        title="Delete this user?"
        message="This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default UserList;
