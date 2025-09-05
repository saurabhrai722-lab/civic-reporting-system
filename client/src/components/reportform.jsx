import { useState } from 'react';
import axios from 'axios';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function ReportForm({ user }) {
  const [form, setForm] = useState({
    category: '',
    customCategory: '',
    description: '',
    location: ''
  });
  const [media, setMedia] = useState(null);
  const [position, setPosition] = useState([19.391, 72.839]); // Default to Vasai

  function LocationMarker() {
    useMapEvents({
      click(e) {
        setPosition([e.latlng.lat, e.latlng.lng]);
      }
    });
    return <Marker position={position} />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const finalCategory = form.category === 'Other' ? form.customCategory : form.category;

    const formData = new FormData();
    formData.append('submittedBy', user.email);
    formData.append('category', finalCategory);
    formData.append('description', form.description);
    formData.append('location', form.location);
    formData.append('latitude', position[0]);
    formData.append('longitude', position[1]);
    formData.append('submittedBy', user.email);
    if (media) formData.append('media', media);

    await axios.post('http://localhost:5000/api/reports/create', formData);
    alert('Complaint submitted!');
    setForm({ category: '', customCategory: '', description: '', location: '' });
    setMedia(null);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-6"></form>)}