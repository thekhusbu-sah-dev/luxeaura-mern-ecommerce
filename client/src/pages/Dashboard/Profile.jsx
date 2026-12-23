import { useState } from 'react';
import { useDispatch } from 'react-redux';
import useAuth from '../../hooks/useAuth';
import { updateProfile } from '../../store/authSlice';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import './Dashboard.css';

const Profile = () => {
  const { user, loading, error } = useAuth();
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    postalCode: user?.address?.postalCode || '',
    password: '',
  });
  const [savedMsg, setSavedMsg] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSavedMsg('');

    const payload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      address: {
        street: form.street.trim(),
        city: form.city.trim(),
        state: form.state.trim(),
        postalCode: form.postalCode.trim(),
        country: 'India',
      },
    };
    if (form.password) payload.password = form.password;

    const res = await dispatch(updateProfile(payload));
    if (updateProfile.fulfilled.match(res)) {
      setSavedMsg('Profile updated successfully!');
      setForm((prev) => ({ ...prev, password: '' }));
    }
  };

  return (
    <main className="page-offset container" style={{ maxWidth: 780, paddingBottom: 70 }}>
      <div className="panel-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h1 style={{ fontSize: 28 }}>My Profile</h1>
            <p style={{ color: '#666', fontSize: 14 }}>{user?.email}</p>
          </div>
          <Badge variant={user?.role === 'admin' ? 'danger' : 'primary'}>
            {user?.role === 'admin' ? 'Administrator' : 'Member'}
          </Badge>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {savedMsg && <div className="alert alert-success">{savedMsg}</div>}

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0 18px' }}>
            <Input label="Full Name" name="name" value={form.name} onChange={handleChange} required />
            <Input label="Phone Number" name="phone" value={form.phone} onChange={handleChange} />
          </div>

          <h3 style={{ fontSize: 18, margin: '8px 0 14px' }}>Default Shipping Address</h3>
          <Input label="Street Address" name="street" value={form.street} onChange={handleChange} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0 18px' }}>
            <Input label="City" name="city" value={form.city} onChange={handleChange} />
            <Input label="State" name="state" value={form.state} onChange={handleChange} />
            <Input label="PIN Code" name="postalCode" value={form.postalCode} onChange={handleChange} />
          </div>

          <h3 style={{ fontSize: 18, margin: '8px 0 14px' }}>Security</h3>
          <Input
            label="New Password (leave blank to keep current)"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="••••••••"
          />

          <Button type="submit" variant="primary" size="lg" loading={loading}>
            Save Changes
          </Button>
        </form>
      </div>
    </main>
  );
};

export default Profile;
