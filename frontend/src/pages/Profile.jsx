import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Alert, Image, Tab, Tabs } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { updateProfileApi, uploadProfileImageApi } from "../api/userApi";
import { changePasswordApi } from "../api/authApi";
import { updateUser } from "../redux/authSlice";
import { getImageUrl } from "../utils/getImageUrl";

const Profile = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    name: user?.name || "",
    contactNumber: user?.contactNumber || "",
    address: {
      houseNumber: user?.address?.houseNumber || "",
      area: user?.address?.area || "",
      city: user?.address?.city || "",
      state: user?.address?.state || "",
      country: user?.address?.country || "",
      pincode: user?.address?.pincode || "",
    },
  });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: "", newPassword: "" });
  const [message, setMessage] = useState({ type: "", text: "" });
  const [passwordMessage, setPasswordMessage] = useState({ type: "", text: "" });
  const [saving, setSaving] = useState(false);

  const handleFieldChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleAddressChange = (e) =>
    setForm({ ...form, address: { ...form.address, [e.target.name]: e.target.value } });

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: "", text: "" });
    try {
      const res = await updateProfileApi(form);
      dispatch(updateUser(res.data.data));
      setMessage({ type: "success", text: "Profile updated successfully" });
    } catch (err) {
      setMessage({ type: "danger", text: err.response?.data?.message || "Could not update profile" });
    } finally {
      setSaving(false);
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("profileImage", file);
    try {
      const res = await uploadProfileImageApi(formData);
      dispatch(updateUser(res.data.data));
      toast.success("Profile photo updated");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not upload image");
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordMessage({ type: "", text: "" });
    try {
      await changePasswordApi(passwordForm);
      setPasswordMessage({ type: "success", text: "Password changed successfully" });
      setPasswordForm({ currentPassword: "", newPassword: "" });
    } catch (err) {
      setPasswordMessage({
        type: "danger",
        text: err.response?.data?.message || "Could not change password",
      });
    }
  };

  return (
    <Container className="py-4" style={{ maxWidth: 720 }}>
      <h2 className="display-font mb-4">My profile</h2>

      <div className="d-flex align-items-center gap-3 mb-4">
        <Image
          src={user?.profileImage ? getImageUrl(user.profileImage) : "https://placehold.co/80x80?text=User"}
          roundedCircle
          width={80}
          height={80}
          style={{ objectFit: "cover" }}
        />
        <div>
          <Form.Label className="btn btn-sm btn-outline-secondary mb-0">
            Change photo
            <Form.Control type="file" accept="image/*" onChange={handleImageChange} hidden />
          </Form.Label>
        </div>
      </div>

      <Tabs defaultActiveKey="details" className="mb-4">
        <Tab eventKey="details" title="Details">
          {message.text && <Alert variant={message.type}>{message.text}</Alert>}
          <Form onSubmit={handleSaveProfile}>
            <Row className="g-3 mb-3">
              <Col md={6}>
                <Form.Label className="small">Full name</Form.Label>
                <Form.Control name="name" value={form.name} onChange={handleFieldChange} />
              </Col>
              <Col md={6}>
                <Form.Label className="small">Contact number</Form.Label>
                <Form.Control
                  name="contactNumber"
                  value={form.contactNumber}
                  onChange={handleFieldChange}
                />
              </Col>
              <Col md={12}>
                <Form.Label className="small text-muted-custom mt-2">Email (cannot be changed)</Form.Label>
                <Form.Control value={user?.email} disabled />
              </Col>
            </Row>

            <h6 className="mt-4 mb-3">Address</h6>
            <Row className="g-3 mb-4">
              <Col md={6}>
                <Form.Label className="small">House / Flat number</Form.Label>
                <Form.Control
                  name="houseNumber"
                  value={form.address.houseNumber}
                  onChange={handleAddressChange}
                />
              </Col>
              <Col md={6}>
                <Form.Label className="small">Area</Form.Label>
                <Form.Control name="area" value={form.address.area} onChange={handleAddressChange} />
              </Col>
              <Col md={6}>
                <Form.Label className="small">City</Form.Label>
                <Form.Control name="city" value={form.address.city} onChange={handleAddressChange} />
              </Col>
              <Col md={6}>
                <Form.Label className="small">State</Form.Label>
                <Form.Control name="state" value={form.address.state} onChange={handleAddressChange} />
              </Col>
              <Col md={6}>
                <Form.Label className="small">Country</Form.Label>
                <Form.Control name="country" value={form.address.country} onChange={handleAddressChange} />
              </Col>
              <Col md={6}>
                <Form.Label className="small">Pincode</Form.Label>
                <Form.Control name="pincode" value={form.address.pincode} onChange={handleAddressChange} />
              </Col>
            </Row>

            <Button type="submit" className="btn-brand" disabled={saving}>
              {saving ? "Saving..." : "Save changes"}
            </Button>
          </Form>
        </Tab>

        <Tab eventKey="password" title="Password">
          {passwordMessage.text && <Alert variant={passwordMessage.type}>{passwordMessage.text}</Alert>}
          <Form onSubmit={handlePasswordSubmit} style={{ maxWidth: 360 }}>
            <Form.Group className="mb-3">
              <Form.Label className="small">Current password</Form.Label>
              <Form.Control
                type="password"
                value={passwordForm.currentPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-4">
              <Form.Label className="small">New password</Form.Label>
              <Form.Control
                type="password"
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                minLength={6}
                required
              />
            </Form.Group>
            <Button type="submit" className="btn-brand">
              Change password
            </Button>
          </Form>
        </Tab>
      </Tabs>
    </Container>
  );
};

export default Profile;
