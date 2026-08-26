import { query } from '../config/db.js';

const parseFeatures = (features) => {
  if (!features) return [];
  try {
    const parsed = JSON.parse(features);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return String(features).split(',').map(feature => feature.trim()).filter(Boolean);
  }
};

const parseImages = (images, fallback) => {
  if (!images) return fallback ? [fallback] : [];
  try {
    const parsed = JSON.parse(images);
    return Array.isArray(parsed) && parsed.length ? parsed : (fallback ? [fallback] : []);
  } catch {
    return fallback ? [fallback] : [];
  }
};

const mapScooter = (scooter) => ({
  ...scooter,
  images: parseImages(scooter.images, scooter.image_url),
  details: {
    label: scooter.label,
    battery: scooter.battery,
    color: scooter.color,
    model_year: scooter.model_year,
    variant: scooter.variant,
    motor_power: scooter.motor_power,
    warranty: scooter.warranty,
    brakes: scooter.brakes,
    tyres: scooter.tyres,
    long_description: scooter.long_description,
    features: parseFeatures(scooter.features),
  },
});

export const getScooters = async (req, res) => {
  try {
    const scooters = await query('SELECT * FROM scooters ORDER BY price ASC');
    const data = scooters.map(mapScooter);
    res.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching scooters:', error);
    res.status(500).json({ success: false, message: 'Server error fetching scooters' });
  }
};

export const createScooter = async (req, res) => {
  const { name, price, range_km, top_speed, charging_time, image_url, images = [], description, details = {} } = req.body;

  if (!name || !price || !range_km || !top_speed || !charging_time || !image_url) {
    return res.status(400).json({ success: false, message: 'Required scooter fields are missing' });
  }

  try {
    const features = Array.isArray(details.features) ? details.features : [];
    const scooterImages = Array.isArray(images) && images.length ? images.slice(0, 5) : [image_url];
    const result = await query(
      `
        INSERT INTO scooters
        (name, price, range_km, top_speed, charging_time, image_url, images, description, label, battery, color, model_year, variant, motor_power, warranty, brakes, tyres, long_description, features)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        name,
        price,
        range_km,
        top_speed,
        charging_time,
        scooterImages[0],
        JSON.stringify(scooterImages),
        description || '',
        details.label || 'Electric scooter',
        details.battery || 'Lithium-ion',
        details.color || '',
        details.model_year || '',
        details.variant || '',
        details.motor_power || '',
        details.warranty || '',
        details.brakes || '',
        details.tyres || '',
        details.long_description || '',
        JSON.stringify(features),
      ]
    );

    res.status(201).json({ success: true, id: result.insertId, message: 'Scooter added successfully' });
  } catch (error) {
    console.error('Error creating scooter:', error);
    res.status(500).json({ success: false, message: 'Server error creating scooter' });
  }
};

export const deleteScooter = async (req, res) => {
  try {
    await query('DELETE FROM scooters WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Scooter deleted successfully' });
  } catch (error) {
    console.error('Error deleting scooter:', error);
    res.status(500).json({ success: false, message: 'Server error deleting scooter' });
  }
};

export const getScooterById = async (req, res) => {
  try {
    const scooter = await query('SELECT * FROM scooters WHERE id = ?', [req.params.id]);
    if (scooter.length === 0) {
      return res.status(404).json({ success: false, message: 'Scooter not found' });
    }
    res.json({ success: true, data: mapScooter(scooter[0]) });
  } catch (error) {
    console.error('Error fetching scooter details:', error);
    res.status(500).json({ success: false, message: 'Server error fetching scooter details' });
  }
};
